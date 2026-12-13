import { ref, computed, inject, watch, onMounted, onBeforeUnmount } from 'vue'

// Shared engine for the UI replicas in this folder.
//
// The stage is laid out at a fixed design width and scaled to fit its parent, like a
// screenshot. A loop runs only while the mock is on screen and calls `apply(t, clock,
// stage)` every frame, with `t` the time in the current cycle. The pointer moves between
// named targets: elements bound with `:ref="target('name')"`, or fixed points in `rests`.
// The last 0.6 s of each cycle fade the stage out, so the loop restarts unseen.
//
// options:
//   designWidth  width the stage is laid out at, in px
//   cycle        loop length, in seconds
//   moves        [[start, end, targetName], ...] pointer moves, in cycle seconds
//   clicks       [time, ...] when the pointer clicks
//   rests        { name: (width, height) => ({ x, y }) }, `rest` is where the pointer starts
//   apply        (t, clock, stageEl) => void, writes the state for time t
//   still        (stageEl) => void, sets the still frame under prefers-reduced-motion
//   fade         false for a loop that ends where it starts and needs no fade (default true)
//   minHeight    shortest stage height that shows the whole replica, in design px. From md
//                up the root is never shorter than that, scaled, and the card grows to fit:
//                bind `rootStyle` on the root and give it the `md:pt-(--mock-min-h)` class.
//
// Poster mode: a parent that provides MOCK_POSTER ({ at, playing }) gets a still frame at
// `at` seconds into the cycle instead of the loop. The loop runs only while the `playing`
// ref is true (the hero board plays a thumbnail while it is hovered or focused).
//
// Pause control: a parent that provides MOCK_PAUSED (a boolean ref) can pause and play the
// loop. Paused, the stage keeps the frame it was on. Under prefers-reduced-motion the loop
// does not start by itself, but it plays when the parent sets the ref to false (the visitor
// pressed play).
//
// Rotation: a parent that turns the mock a quarter turn clockwise with a CSS transform (the
// large preview on a phone held upright) provides MOCK_ROTATED (a boolean ref), so the
// pointer maps its targets' screen positions back to the stage.

export const MOCK_POSTER = Symbol('mockPoster')
export const MOCK_PAUSED = Symbol('mockPaused')
export const MOCK_ROTATED = Symbol('mockRotated')

const FADE = 0.6
const CLICK = 0.4

export const clamp01 = (v) => Math.min(Math.max(v, 0), 1)
export const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2)

export function useMockStage(options) {
  const {
    designWidth,
    cycle,
    moves = [],
    clicks = [],
    rests = {},
    apply,
    still,
    fade = true,
    minHeight,
  } = options

  const poster = inject(MOCK_POSTER, null)
  const paused = inject(MOCK_PAUSED, null)
  const rotated = inject(MOCK_ROTATED, null)

  const rootEl = ref(null)
  const stageEl = ref(null)
  const cursorEl = ref(null)
  const scale = ref(0.6)
  const stageH = ref(600)
  const animated = ref(true)
  const fading = ref(false)

  const targetEls = {}
  const lastPos = {}

  function target(name) {
    return (el) => {
      targetEls[name] = el?.$el ?? el
    }
  }

  function targetPos(name) {
    if (rests[name]) return rests[name](designWidth, stageH.value)
    const el = targetEls[name]
    const root = stageEl.value
    if (el && root && el.isConnected) {
      const r = el.getBoundingClientRect()
      const s = root.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      // turned a quarter clockwise, the stage's x runs down the screen and its y runs right to left
      lastPos[name] = rotated?.value
        ? { x: (cy - s.top) / scale.value, y: (s.right - cx) / scale.value }
        : { x: (cx - s.left) / scale.value, y: (cy - s.top) / scale.value }
    }
    return lastPos[name] ?? targetPos('rest')
  }
  if (!rests.rest) rests.rest = (w, h) => ({ x: w / 2, y: h / 2 })

  function cursorAt(t) {
    let prev = 'rest'
    for (const [from, to, name] of moves) {
      if (t < from) return targetPos(prev)
      if (t < to) {
        const a = targetPos(prev)
        const b = targetPos(name)
        const p = ease((t - from) / (to - from))
        return { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p }
      }
      prev = name
    }
    return targetPos(prev)
  }

  function render(clock) {
    const t = clock % cycle
    const stage = stageEl.value
    if (!stage) return
    const nextFading = fade && t >= cycle - FADE
    if (fading.value !== nextFading) fading.value = nextFading
    apply(t, clock, stage)

    const cursor = cursorEl.value?.$el ?? cursorEl.value
    if (cursor) {
      const pos = cursorAt(t)
      let click = 0
      for (const c of clicks) if (t >= c && t - c < CLICK) click = 1 - (t - c) / CLICK
      cursor.style.transform = `translate(${pos.x}px, ${pos.y}px)`
      cursor.style.setProperty('--click', click.toFixed(3))
    }
  }

  let raf = 0
  let last = 0
  let clock = 0
  let resizeObserver
  let visibilityObserver
  let stopWatch

  function frame(now) {
    clock += last ? Math.min((now - last) / 1000, 0.1) : 0
    last = now
    render(clock)
    raf = requestAnimationFrame(frame)
  }

  function start() {
    if (raf || !animated.value) return
    last = 0
    raf = requestAnimationFrame(frame)
  }

  function stop() {
    cancelAnimationFrame(raf)
    raf = 0
    // Stopped in the fade, the stage would stay hidden.
    fading.value = false
  }

  // Shows the frame at time t of the cycle (for checking a moment by hand).
  function seek(t) {
    clock = t
    render(t)
  }

  function fit() {
    const el = rootEl.value
    if (!el) return
    scale.value = el.clientWidth / designWidth
    stageH.value = el.clientHeight / scale.value
  }

  onMounted(() => {
    fit()
    resizeObserver = new ResizeObserver(fit)
    resizeObserver.observe(rootEl.value)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      animated.value = false
      still?.(stageEl.value)
      // Without a pause control there is no way to ask for the loop.
      if (!paused) return
    }
    if (poster && !reduced) {
      clock = poster.at
      // The first render sets the replica's state; the second places the pointer on the
      // targets that state shows.
      requestAnimationFrame(() => {
        render(clock)
        requestAnimationFrame(() => render(clock))
      })
      stopWatch = watch(poster.playing, (on) => (on ? start() : stop()))
      return
    }
    const visible = ref(false)
    visibilityObserver = new IntersectionObserver(([entry]) => {
      visible.value = entry.isIntersecting
    })
    visibilityObserver.observe(rootEl.value)
    stopWatch = watch(
      () => visible.value && !paused?.value,
      (run) => {
        if (run) {
          // Asked to play under reduced motion: the pointer comes back with the loop.
          animated.value = true
          start()
        } else stop()
      },
    )
  })

  onBeforeUnmount(() => {
    stop()
    resizeObserver?.disconnect()
    visibilityObserver?.disconnect()
    stopWatch?.()
  })

  // Padding in % is a share of the root's width, so this keeps the stage at least
  // minHeight design px tall at any scale.
  const rootStyle = minHeight
    ? { '--mock-min-h': `${((minHeight / designWidth) * 100).toFixed(3)}%` }
    : {}

  const stageStyle = computed(() => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: `${designWidth}px`,
    height: `${stageH.value}px`,
    transform: `scale(${scale.value})`,
    transformOrigin: '0 0',
    opacity: fading.value ? 0 : 1,
    transition: 'opacity 0.5s ease',
  }))

  return { rootEl, stageEl, cursorEl, animated, rootStyle, stageStyle, target, start, stop, seek }
}
