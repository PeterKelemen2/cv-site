<script setup>
// A scaled replica of BlackBox Mod Manager's main window (WPF, dark theme) that plays one
// short workflow: drag a Binary mod up the load order, switch a mod off, open the log and
// deploy. The key words (game, profile, tabs, mod kinds, the pending note and the buttons)
// are the app's own labels (src/data/mocks/bmm.js); the rest are skeleton bars. Colours,
// radii and sizes are the app's own tokens (Theme/Colors.xaml and Theme/Metrics.xaml in the
// BMM repo); the corner glow is the "Corner" hero look with Most Wanted's palette
// (Assets/GameImages/mw_colors.png).
import { ref, computed } from 'vue'
import MockCursor from './MockCursor.vue'
import labels from '@/data/mocks/bmm'
import { useMockStage, clamp01, ease } from './useMockStage'

const CYCLE = 16
const ROW = 58 // ModRowHeight 52 + 6 margin
const DRAG_ID = 4
const FROM = 4
const TO = 1
const PRESS = 1.5
const DROP = 2.9
const MOVE = [1.6, 2.8]
const TOGGLE_ID = 2
const TOGGLE_AT = 4.45
const LOG_AT = 5.95
const DEPLOY_AT = 7.35
const DONE = 11

const MOVES = [
  [0.6, 1.4, `slot${FROM}`],
  [MOVE[0], MOVE[1], `slot${TO}`],
  [3.5, 4.3, 'toggle'],
  [5.0, 5.8, 'tabLog'],
  [6.4, 7.2, 'deployBtn'],
  [12.0, 13.0, 'rest2'],
]
const CLICKS = [PRESS, DROP, 4.4, 5.9, 7.3]

// Most Wanted's mods (the names are bars): name width, kind, and the route line width.
const mods = [
  { id: 0, name: 196, kind: 'asi' },
  { id: 1, name: 150, kind: 'asi' },
  { id: 2, name: 176, kind: 'asi' },
  { id: 3, name: 130, kind: 'asi' },
  { id: 4, name: 168, kind: 'binary' },
  { id: 5, name: 158, kind: 'binary', route: 92 },
]
const oldLog = [250, 196, 270, 180, 232]
const newLog = [206, 248, 290, 226, 264, 214, 252, 176, 238]
const options = [
  { key: 44, editor: 'text' },
  { key: 52, editor: 'on' },
  { key: 38, editor: 'on' },
  { key: 46, editor: 'on' },
  { key: 108, editor: 'text' },
  { key: 52, editor: 'on' },
  { key: 46, editor: 'text' },
]
// Most Wanted's hero palette, 16 x 4 (mw_colors.png).
const hero = [
  '#85999e #d1d8d4 #05060a #f3f4f0 #05060a #d1d8d4 #85999e #5b7177 #0f424f #aababc #5b7177 #0f424f #85999e #d1d8d4 #05060a #aababc',
  '#aababc #85999e #05060a #05060a #85999e #d1d8d4 #4e4b48 #29221f #aababc #4e4b48 #0f424f #f3f4f0 #aababc #05060a #29221f #d1d8d4',
  '#05060a #05060a #8d6e4d #05060a #05060a #29221f #05060a #4e4b48 #5b7177 #05060a #05060a #f3f4f0 #8d6e4d #05060a #4e4b48 #85999e',
  '#29221f #05060a #05060a #5b7177 #5b7177 #aababc #f3f4f0 #05060a #0f424f #05060a #5b7177 #f3f4f0 #05060a #4e4b48 #29221f #05060a',
]
const heroStyle = {
  backgroundImage: hero
    .map((row) => `linear-gradient(90deg, ${row.split(' ').join(', ')})`)
    .join(', '),
  backgroundSize: '100% 25%',
  backgroundPosition: '0 0, 0 33.33%, 0 66.67%, 0 100%',
  backgroundRepeat: 'no-repeat',
}

const order = ref([0, 1, 2, 3, 4, 5])
const dragging = ref(false)
const ghostSlot = ref(FROM)
const enabled = ref([true, true, true, true, true, true])
const pending = ref(false)
const tab = ref('options')
const deploying = ref(false)
const deployed = ref(false)
const logCount = ref(0)

function set(r, v) {
  if (r.value !== v) r.value = v
}

// The rows in their current places: while dragging, the dragged mod sits in the ghost slot.
const slots = computed(() => {
  const ids = order.value.filter((id) => id !== DRAG_ID || !dragging.value)
  if (dragging.value) ids.splice(ghostSlot.value, 0, DRAG_ID)
  const at = {}
  ids.forEach((id, i) => (at[id] = i))
  return at
})

function apply(t, clock, stage) {
  const p = ease(clamp01((t - MOVE[0]) / (MOVE[1] - MOVE[0])))
  const dragY = (FROM + (TO - FROM) * p) * ROW
  stage.style.setProperty('--drag-y', `${dragY}px`)

  set(dragging, t >= PRESS && t < DROP)
  set(ghostSlot, Math.round(FROM + (TO - FROM) * p))
  const dropped = t >= DROP
  if ((order.value[TO] === DRAG_ID) !== dropped) {
    order.value = dropped ? [0, 4, 1, 2, 3, 5] : [0, 1, 2, 3, 4, 5]
  }
  const on = t < TOGGLE_AT
  if (enabled.value[TOGGLE_ID] !== on) {
    enabled.value = enabled.value.map((v, i) => (i === TOGGLE_ID ? on : v))
  }
  set(pending, t >= DROP + 0.05 && t < DONE)
  set(tab, t >= LOG_AT ? 'log' : 'options')
  set(deploying, t >= DEPLOY_AT && t < DONE)
  set(deployed, t >= DONE)
  set(
    logCount,
    t >= DEPLOY_AT ? Math.min(newLog.length, Math.floor((t - DEPLOY_AT) / 0.42) + 1) : 0,
  )
}

const { rootEl, stageEl, cursorEl, animated, stageStyle, target, start, stop, seek } = useMockStage(
  {
    designWidth: 1000,
    cycle: CYCLE,
    moves: MOVES,
    clicks: CLICKS,
    rests: {
      rest: (w, h) => ({ x: w * 0.42, y: h * 0.2 }),
      rest2: (w, h) => ({ x: w * 0.6, y: h * 0.55 }),
    },
    apply,
    still: () => {
      tab.value = 'options'
    },
  },
)
</script>

<template>
  <div ref="rootEl" class="relative h-full w-full overflow-hidden" aria-hidden="true">
    <div ref="stageEl" class="bm" :style="stageStyle">
      <!-- the hero corner accent: the game's palette, blurred, fading from the corner -->
      <div class="bm-hero" :style="heroStyle" />

      <!-- the bar: game, profile, settings -->
      <div class="bm-bar">
        <span class="bm-combo" style="width: 240px"><span class="t">{{ labels.game }}</span></span>
        <span class="bm-combo" style="width: 200px"
          ><span class="t">{{ labels.profile }}</span></span
        >
        <span class="bm-icon-btn"><i class="bm-dots" /></span>
        <span class="bm-icon-btn ml-auto">
          <svg viewBox="0 0 24 24" class="bm-ico">
            <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
            <circle cx="16" cy="7" r="2" />
            <circle cx="10" cy="17" r="2" />
          </svg>
        </span>
      </div>

      <div class="bm-main">
        <!-- the mod list -->
        <section class="bm-card bm-mods">
          <div class="flex items-center gap-1 px-[2px] pt-[2px] pb-[6px]">
            <span class="bm-icon-btn"
              ><svg viewBox="0 0 24 24" class="bm-ico"><path d="M12 5v14M5 12h14" /></svg
            ></span>
            <span class="bm-icon-btn ml-auto"
              ><svg viewBox="0 0 24 24" class="bm-ico"><path d="M6 15l6-6 6 6" /></svg
            ></span>
            <span class="bm-icon-btn"
              ><svg viewBox="0 0 24 24" class="bm-ico"><path d="M6 9l6 6 6-6" /></svg
            ></span>
            <span class="bm-icon-btn bm-icon-btn--danger ml-[6px]">
              <svg viewBox="0 0 24 24" class="bm-ico">
                <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
              </svg>
            </span>
          </div>

          <div class="bm-list">
            <!-- fixed points for the pointer: the drag handle of each slot -->
            <span
              v-for="i in mods.length"
              :key="`s${i}`"
              :ref="target(`slot${i - 1}`)"
              class="bm-slot-mark"
              :style="{ top: `${(i - 1) * ROW + 26}px` }"
            />

            <div
              v-for="m in mods"
              :key="m.id"
              class="bm-row"
              :class="{
                'is-selected': m.id === 0,
                'is-ghost': dragging && m.id === DRAG_ID,
                'is-off': !enabled[m.id],
              }"
              :style="{ top: `${slots[m.id] * ROW}px` }"
            >
              <span class="bm-handle"><i /><i /><i /></span>
              <span
                :ref="m.id === TOGGLE_ID ? target('toggle') : undefined"
                class="bm-toggle"
                :class="{ 'is-on': enabled[m.id] }"
                ><i
              /></span>
              <span class="bm-order">{{ slots[m.id] + 1 }}</span>
              <span class="flex min-w-0 flex-col gap-[7px]">
                <span class="b b-hi b-name" :style="{ width: `${m.name}px` }" />
                <span class="flex items-center gap-[5px]">
                  <span class="t t-hint">{{ labels.kinds[m.kind] }}</span>
                  <i class="bm-sep" />
                  <span class="b b-hint" style="width: 62px" />
                  <i class="bm-sep" />
                  <span class="b b-hint" style="width: 34px" />
                  <i class="bm-sep" />
                  <span class="b b-hint" style="width: 30px" />
                  <template v-if="m.route">
                    <i class="bm-sep" />
                    <span class="b b-hint" :style="{ width: `${m.route}px` }" />
                  </template>
                </span>
              </span>
            </div>

            <!-- the floating copy of the dragged row -->
            <div v-if="dragging" class="bm-row bm-row--float" style="top: var(--drag-y)">
              <span class="bm-handle is-hot"><i /><i /><i /></span>
              <span class="bm-toggle is-on"><i /></span>
              <span class="bm-order">{{ FROM + 1 }}</span>
              <span class="flex min-w-0 flex-col gap-[7px]">
                <span class="b b-hi b-name" :style="{ width: `${mods[DRAG_ID].name}px` }" />
                <span class="flex items-center gap-[5px]">
                  <span class="t t-hint">{{ labels.kinds[mods[DRAG_ID].kind] }}</span>
                  <i class="bm-sep" />
                  <span class="b b-hint" style="width: 62px" />
                  <i class="bm-sep" />
                  <span class="b b-hint" style="width: 34px" />
                  <i class="bm-sep" />
                  <span class="b b-hint" style="width: 30px" />
                </span>
              </span>
            </div>
          </div>
        </section>

        <!-- the tabs: Mod, Mod options, Loader, Conflicts, Log -->
        <section class="bm-card bm-tabs-card">
          <div class="bm-tabs">
            <span
              v-for="(name, i) in labels.tabs"
              :key="i"
              :ref="i === 4 ? target('tabLog') : undefined"
              class="bm-tab"
              :class="{ 'is-on': (tab === 'options' && i === 1) || (tab === 'log' && i === 4) }"
            >
              <span class="t">{{ name }}</span>
            </span>
          </div>

          <!-- Mod options: the .ini of the selected mod -->
          <div v-if="tab === 'options'" class="flex flex-col gap-[7px] px-[6px] pt-[8px]">
            <span class="b b-hint" style="width: 300px" />
            <span class="b b-hint" style="width: 110px" />
            <span class="b b-hi b-name mt-[6px]" style="width: 184px" />
            <span class="b b-hint" style="width: 160px" />
            <template v-for="(section, s) in [options.slice(0, 1), options.slice(1)]" :key="s">
              <span class="b b-hi b-caps mt-[8px]" :style="{ width: s ? '36px' : '74px' }" />
              <div class="bm-section">
                <div v-for="(o, i) in section" :key="i" class="bm-opt">
                  <span class="b b-hi" :style="{ width: `${o.key}px` }" />
                  <span class="bm-help ml-auto" />
                  <span class="bm-editor">
                    <span v-if="o.editor === 'on'" class="bm-toggle is-on"><i /></span>
                    <span v-else class="bm-textbox"
                      ><span class="b b-hi" style="width: 28px"
                    /></span>
                  </span>
                  <span class="bm-check" />
                  <span class="b b-hint" style="width: 24px" />
                </div>
              </div>
            </template>
          </div>

          <!-- Log -->
          <div v-else class="flex flex-col gap-[8px] px-[8px] pt-[10px]">
            <div v-for="(w, i) in oldLog" :key="`o${i}`" class="bm-log">
              <span class="b b-log b-dim" style="width: 52px" />
              <span class="b b-log" :style="{ width: `${w}px` }" />
            </div>
            <div v-for="(w, i) in newLog.slice(0, logCount)" :key="`n${i}`" class="bm-log is-new">
              <span class="b b-log b-dim" style="width: 52px" />
              <span
                class="b b-log"
                :class="{ 'b-ok': i === newLog.length - 1 }"
                :style="{ width: `${w}px` }"
              />
            </div>
          </div>
        </section>
      </div>

      <!-- pending note and the two actions -->
      <div class="bm-actions">
        <span v-if="pending" class="bm-pending">
          <svg viewBox="0 0 24 24" class="bm-ico">
            <path d="M12 4l9 16H3z" />
            <path d="M12 10v4M12 17h0" />
          </svg>
          <span class="t">{{ labels.pending }}</span>
        </span>
        <span v-if="deploying" class="bm-btn bm-btn--danger ml-auto"
          ><span class="t">{{ labels.cancel }}</span></span
        >
        <span
          :ref="target('deployBtn')"
          class="bm-btn bm-btn--success"
          :class="{ 'ml-auto': !deploying }"
        >
          <i v-if="deploying" class="bm-spinner" />
          <span class="t">{{ labels.deploy }}</span>
        </span>
        <span class="bm-btn bm-btn--danger"><span class="t">{{ labels.revert }}</span></span>
      </div>

      <!-- status bar: what the app does, and what the game directory holds -->
      <div class="bm-status">
        <span
          class="b b-hint"
          :style="{ width: deploying ? '150px' : deployed ? '120px' : '108px' }"
        />
        <span class="b b-hint ml-auto" :style="{ width: deployed ? '330px' : '300px' }" />
        <span class="b b-dim" style="width: 64px" />
      </div>

      <MockCursor v-if="animated" ref="cursorEl" />
    </div>
  </div>
</template>

<style scoped>
.bm {
  --base: #16181d;
  --raised: #1e2127;
  --raised-glass: rgb(30 33 39 / 0.75);
  --overlay: #262a32;
  --hover: #2e333d;
  --border: #333944;
  --border-strong: #4a5261;
  --text: #e6e9ef;
  --text-2: #a0a8b6;
  --text-dim: #6b7280;
  --accent: #4c8dff;
  --success: #3fb950;
  --danger: #e5534b;
  --warning: #d29922;
  --on-accent: #0b0d11;

  display: flex;
  flex-direction: column;
  padding: 12px;
  background: var(--base);
  color: var(--text);
}

/* the corner accent: weight 0.6 at the corner, gaussian fade to nothing */
.bm-hero {
  position: absolute;
  top: 0;
  left: 0;
  width: 480px;
  height: 120px;
  filter: blur(14px);
  opacity: 0.6;
  mask-image: radial-gradient(100% 100% at 0 0, #000 0%, rgb(0 0 0 / 0.55) 35%, transparent 80%);
  transform: scale(1.15);
  transform-origin: 0 0;
}

/* real words: the app's UI face (Inter), a step above its 13/11 px so they read on the card */
.t {
  display: block;
  flex: none;
  font:
    15px/1 Inter,
    'Segoe UI',
    system-ui,
    sans-serif;
  white-space: nowrap;
}
.t-hint {
  color: var(--text-2);
  font-size: 14px;
}

/* skeleton words */
.b {
  display: block;
  flex: none;
  height: 6px;
  border-radius: 2px;
  background: currentColor;
}
.b-hi {
  color: rgb(230 233 239 / 0.8);
}
.b-name {
  height: 8px;
}
.b-caps {
  height: 7px;
}
.b-hint {
  color: rgb(160 168 182 / 0.6);
  height: 5px;
}
.b-dim {
  color: rgb(107 114 128 / 0.7);
  height: 5px;
}
.b-log {
  color: rgb(230 233 239 / 0.62);
  height: 5px;
  border-radius: 1px;
}
.b-log.b-dim {
  color: rgb(107 114 128 / 0.7);
}
.b-ok {
  color: var(--success);
}

.bm-ico {
  width: 15px;
  height: 15px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* the bar */
.bm-bar {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 28px;
  margin-bottom: 8px;
}
.bm-combo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 28px;
  padding: 0 10px;
  border-radius: 6px;
  background: var(--raised);
  box-shadow: inset 0 0 0 1px var(--border);
}
.bm-combo::after {
  content: '';
  width: 6px;
  height: 6px;
  border-right: 1.6px solid var(--text-2);
  border-bottom: 1.6px solid var(--text-2);
  transform: translateY(-2px) rotate(45deg);
}
.bm-icon-btn {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  color: var(--text-2);
}
.bm-icon-btn--danger {
  color: var(--danger);
}
.bm-dots {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--text-2);
  box-shadow:
    -6px 0 var(--text-2),
    6px 0 var(--text-2);
}

/* the two cards */
.bm-main {
  position: relative;
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 8px;
  flex: 1;
  min-height: 0;
}
.bm-card {
  min-height: 0;
  overflow: hidden;
  border-radius: 10px;
  background: var(--raised-glass);
  box-shadow: inset 0 0 0 1px var(--border);
}
.bm-mods {
  display: flex;
  flex-direction: column;
  padding: 4px;
}
.bm-list {
  position: relative;
  flex: 1;
}
.bm-slot-mark {
  position: absolute;
  left: 15px;
  width: 1px;
  height: 1px;
}

/* a mod row (ModRowTemplate) */
.bm-row {
  position: absolute;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  height: 52px;
  padding: 6px 8px;
  border-radius: 6px;
  background: var(--overlay);
  box-shadow: inset 0 0 0 1px transparent;
  transition: top 0.18s ease-out;
}
.bm-row.is-selected {
  box-shadow: inset 0 0 0 1px var(--accent);
}
/* the ghost: recessed to the window fill, a dashed accent outline, no content */
.bm-row.is-ghost {
  background: var(--base);
  box-shadow: none;
  outline: 1px dashed var(--accent);
  outline-offset: -1px;
}
.bm-row.is-ghost > * {
  visibility: hidden;
}
.bm-row--float {
  z-index: 3;
  transition: none;
  box-shadow:
    inset 0 0 0 1px var(--border-strong),
    0 10px 24px rgb(0 0 0 / 0.55);
  transform: translateX(6px) rotate(-0.6deg);
}
.bm-handle {
  display: flex;
  flex-direction: column;
  gap: 3px;
  width: 14px;
  margin-right: 8px;
}
.bm-handle i {
  height: 1.5px;
  border-radius: 1px;
  background: var(--text-2);
}
.bm-handle.is-hot i {
  background: var(--text);
}
.bm-order {
  min-width: 18px;
  margin-right: 8px;
  color: var(--text-2);
  font: 11px/1 var(--font-sans);
}
.bm-row.is-off .b-name {
  color: rgb(160 168 182 / 0.6);
}

/* TogglePill: 36 x 20 track, 14 knob */
.bm-toggle {
  position: relative;
  width: 36px;
  height: 20px;
  flex: none;
  margin-right: 8px;
  border-radius: 10px;
  background: var(--raised);
  box-shadow: inset 0 0 0 1px var(--border-strong);
  transition: background 0.2s;
}
.bm-toggle i {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 14px;
  height: 14px;
  border-radius: 7px;
  background: var(--text-2);
  transition:
    transform 0.2s ease,
    background 0.2s;
}
.bm-toggle.is-on {
  background: var(--accent);
  box-shadow: none;
}
.bm-toggle.is-on i {
  transform: translateX(16px);
  background: var(--on-accent);
}

/* the tab card */
.bm-tabs-card {
  padding: 4px 8px;
}
.bm-tabs {
  display: flex;
  gap: 4px;
  border-bottom: 1px solid var(--border);
}
.bm-tab {
  position: relative;
  padding: 6px 8px;
  color: var(--text-2);
  transition: color 0.2s;
}
.bm-tab.is-on {
  color: var(--text);
}
.bm-tab.is-on::after {
  content: '';
  position: absolute;
  left: 4px;
  right: 4px;
  bottom: -1px;
  height: 2px;
  border-radius: 1px;
  background: var(--accent);
  animation: grow 0.25s ease-out;
}
@keyframes grow {
  from {
    transform: scaleX(0);
  }
}
.bm-section {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px;
  border-radius: 10px;
  background: rgb(30 33 39 / 0.6);
  box-shadow: inset 0 0 0 1px var(--border);
}
.bm-opt {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 28px;
}
.bm-help {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1.2px var(--text-dim);
}
.bm-editor {
  display: flex;
  align-items: center;
  width: 110px;
}
.bm-editor .bm-toggle {
  margin-right: 0;
}
.bm-textbox {
  display: flex;
  align-items: center;
  width: 110px;
  height: 26px;
  padding: 0 8px;
  border-radius: 6px;
  background: var(--base);
  box-shadow: inset 0 0 0 1px var(--border);
}
.bm-check {
  width: 14px;
  height: 14px;
  border-radius: 4px;
  box-shadow: inset 0 0 0 1.2px var(--border-strong);
}
.bm-log {
  display: flex;
  gap: 10px;
}
.bm-log.is-new {
  animation: log-in 0.25s ease-out;
}
@keyframes log-in {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
}

/* the actions row */
.bm-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 28px;
  margin-top: 8px;
}
.bm-pending {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: 2px;
  color: var(--warning);
  animation: log-in 0.3s ease-out;
}
.bm-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 100px;
  height: 28px;
  padding: 0 12px;
  border-radius: 6px;
  background: var(--raised);
}
.bm-btn--success {
  color: var(--success);
  box-shadow: inset 0 0 0 1px var(--success);
}
.bm-btn--danger {
  color: var(--danger);
  box-shadow: inset 0 0 0 1px var(--danger);
}
.bm-spinner {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 1.6px solid var(--success);
  border-right-color: transparent;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* status bar */
.bm-status {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 18px;
  margin-top: 8px;
  padding: 0 4px;
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
</style>
