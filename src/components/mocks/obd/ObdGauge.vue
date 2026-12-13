<script setup>
// A round gauge as DotNetObd's dashboard draws it (components/dashboard/BaseGauge.vue there):
// a 270° arc whose fill follows the needle, a red redline zone with a glow, major and minor
// ticks, a tapered needle with a drop shadow, the unit text and the digital value under the
// hub. The default slot draws on the face, under the needle.
import { computed } from 'vue'

const props = defineProps({
  value: { type: Number, required: true },
  min: { type: Number, default: 0 },
  max: { type: Number, default: 10 },
  multiplier: { type: Number, default: 1 },
  redline: { type: Number, default: 8 },
  tickStep: { type: Number, default: 1 },
  minorTickCount: { type: Number, default: 5 },
  highlight: { type: Array, default: () => [] },
  // the unit text and its size in viewBox units (the face is 300 across)
  unit: { type: String, default: '' },
  unitSize: { type: Number, default: 18 },
  // a long unit on a small face: narrower letters, no extra spacing
  compact: { type: Boolean, default: false },
  decimals: { type: Number, default: 0 },
  size: { type: Number, default: 320 },
})

const SVG = 300
const C = SVG / 2
const R = 108
const TRACK = 10
const FS = 11
const FACE = R + TRACK / 2 + 30
const START = 135
const SWEEP = 270
const NEEDLE_COLOR = '#ff3b3b'

const uid = `obd${Math.random().toString(36).slice(2, 8)}`

function polar(r, deg) {
  const a = (deg * Math.PI) / 180
  return { x: C + r * Math.cos(a), y: C + r * Math.sin(a) }
}
function arc(a0, a1, r = R) {
  const p0 = polar(r, a0)
  const p1 = polar(r, a1)
  return `M ${p0.x} ${p0.y} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p1.x} ${p1.y}`
}
function angleOf(v) {
  const c = Math.min(Math.max(v, props.min), props.max)
  return START + ((c - props.min) / (props.max - props.min)) * SWEEP
}

const display = computed(() => props.value / props.multiplier)
const needleDeg = computed(() => angleOf(display.value))
const inRedline = computed(() => display.value >= props.redline)

const ticks = computed(() => {
  const out = []
  for (let v = props.min; v <= props.max + 1e-6; v += props.tickStep) {
    const a = angleOf(v)
    const o = polar(R + 7, a)
    const i = polar(R - 4, a)
    const l = polar(R + 22, a)
    out.push({
      v,
      o,
      i,
      l,
      hl: props.highlight.includes(v),
      red: v >= props.redline,
    })
  }
  return out
})

const minorTicks = computed(() => {
  const out = []
  const step = props.tickStep / props.minorTickCount
  for (let v = props.min; v < props.max - 1e-6; v += props.tickStep) {
    for (let k = 1; k < props.minorTickCount; k++) {
      const mv = v + k * step
      if (mv > props.max) break
      const a = angleOf(mv)
      out.push({ k: mv, o: polar(R + 4, a), i: polar(R - 4, a), hl: props.highlight.includes(mv) })
    }
  }
  return out
})

const fullArc = arc(START, START + SWEEP)
const normalArc = computed(() =>
  needleDeg.value > START + 0.01 ? arc(START, needleDeg.value) : null,
)
const redArc = computed(() =>
  inRedline.value
    ? arc(angleOf(props.redline), Math.max(needleDeg.value, angleOf(props.redline) + 0.01))
    : null,
)

// The needle: a trapezoid with rounded corners, drawn pointing down and rotated into place.
function roundedPolygon(pts, r) {
  const parts = []
  pts.forEach((cur, i) => {
    const prev = pts[(i - 1 + pts.length) % pts.length]
    const next = pts[(i + 1) % pts.length]
    const d1 = { x: prev.x - cur.x, y: prev.y - cur.y }
    const d2 = { x: next.x - cur.x, y: next.y - cur.y }
    const l1 = Math.hypot(d1.x, d1.y)
    const l2 = Math.hypot(d2.x, d2.y)
    const cr = Math.min(r, l1 / 2, l2 / 2)
    const t1 = { x: cur.x + (d1.x / l1) * cr, y: cur.y + (d1.y / l1) * cr }
    const t2 = { x: cur.x + (d2.x / l2) * cr, y: cur.y + (d2.y / l2) * cr }
    const sweep = (d1.y / l1) * (d2.x / l2) - (d1.x / l1) * (d2.y / l2) > 0 ? 1 : 0
    parts.push(`${i ? 'L' : 'M'} ${t1.x} ${t1.y}`, `A ${cr} ${cr} 0 0 ${sweep} ${t2.x} ${t2.y}`)
  })
  return `${parts.join(' ')} Z`
}
const LEN = R - TRACK / 2 + 12
const needlePath = roundedPolygon(
  [
    { x: C + 1.5, y: C + LEN },
    { x: C + 4, y: C - 18 },
    { x: C - 4, y: C - 18 },
    { x: C - 1.5, y: C + LEN },
  ],
  3,
)

// The unit sits over the value; a large unit moves up to keep clear of it.
const VALUE_Y = C + R * 0.68
const unitY = computed(() =>
  Math.min(C + R * 0.48, VALUE_Y - (FS * 1.35) / 2 - props.unitSize / 2 - 3),
)

const valueText = computed(() => props.value.toFixed(props.decimals))
const tickColor = (t) => (t.hl ? NEEDLE_COLOR : t.red ? '#ef4444' : '#94a3b8')
</script>

<template>
  <div class="gauge" :style="{ width: `${size}px`, height: `${size}px` }">
    <svg :viewBox="`0 0 ${SVG} ${SVG}`" :width="size" :height="size" class="block overflow-visible">
      <defs>
        <filter :id="`ns-${uid}`" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#661818" flood-opacity="0.7" />
        </filter>
        <linearGradient :id="`an-${uid}`" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#334155" />
          <stop offset="100%" stop-color="#64748b" />
        </linearGradient>
        <linearGradient :id="`ar-${uid}`" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#ef4444" />
          <stop offset="100%" stop-color="#ff2020" />
        </linearGradient>
        <radialGradient :id="`fc-${uid}`" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#1e293b" />
          <stop offset="100%" stop-color="#0f172a" />
        </radialGradient>
        <radialGradient :id="`hb-${uid}`" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stop-color="#475569" />
          <stop offset="100%" stop-color="#1e293b" />
        </radialGradient>
      </defs>

      <circle :cx="C" :cy="C" :r="FACE" :fill="`url(#fc-${uid})`" />
      <path
        :d="fullArc"
        fill="none"
        stroke="#1e3a5f"
        :stroke-width="TRACK"
        stroke-linecap="round"
      />
      <path
        v-if="normalArc"
        :d="normalArc"
        fill="none"
        :stroke="`url(#an-${uid})`"
        :stroke-width="TRACK"
      />
      <path
        v-if="redArc"
        :d="redArc"
        fill="none"
        :stroke="`url(#ar-${uid})`"
        :stroke-width="TRACK"
        class="red-glow"
      />

      <g>
        <template v-for="t in ticks" :key="t.v">
          <line
            :x1="t.o.x"
            :y1="t.o.y"
            :x2="t.i.x"
            :y2="t.i.y"
            :stroke="tickColor(t)"
            :stroke-width="t.hl ? 2.5 : t.red ? 2 : 1.5"
            stroke-linecap="round"
          />
          <text
            :x="t.l.x"
            :y="t.l.y"
            text-anchor="middle"
            dominant-baseline="central"
            :fill="tickColor(t)"
            :font-size="FS"
            font-weight="600"
            class="num"
          >
            {{ t.v }}
          </text>
        </template>
        <line
          v-for="t in minorTicks"
          :key="`m${t.k}`"
          :x1="t.o.x"
          :y1="t.o.y"
          :x2="t.i.x"
          :y2="t.i.y"
          :stroke="t.hl ? NEEDLE_COLOR : '#ededed'"
          :stroke-width="t.hl ? 3 : 1"
          stroke-linecap="round"
        />
      </g>

      <text
        :x="C"
        :y="unitY"
        text-anchor="middle"
        dominant-baseline="central"
        :font-size="unitSize"
        font-weight="500"
        :letter-spacing="compact ? '0.01em' : '0.12em'"
        :class="['unit', { compact }]"
      >
        {{ unit }}
      </text>
      <text
        :x="C"
        :y="VALUE_Y"
        text-anchor="middle"
        dominant-baseline="central"
        :fill="inRedline ? '#ef4444' : '#e2e8f0'"
        :font-size="FS * 1.35"
        font-weight="700"
        class="num"
      >
        {{ valueText }}
      </text>

      <slot :cx="C" :cy="C" :face="FACE" />

      <g
        :style="{ transform: `rotate(${needleDeg - 90}deg)`, transformOrigin: `${C}px ${C}px` }"
        :filter="`url(#ns-${uid})`"
      >
        <path :d="needlePath" :fill="NEEDLE_COLOR" />
      </g>
      <circle
        :cx="C"
        :cy="C"
        r="10"
        :fill="`url(#hb-${uid})`"
        stroke="#475569"
        stroke-width="1.5"
      />
    </svg>
  </div>
</template>

<style scoped>
.gauge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border: 2px solid #334155;
  border-radius: 50%;
  background: radial-gradient(circle at 40% 35%, #1e293b, #0f172a);
  box-shadow:
    0 8px 32px rgb(0 0 0 / 0.6),
    0 0 0 1px rgb(255 255 255 / 0.04),
    inset 0 1px 0 rgb(255 255 255 / 0.05),
    inset 0 -1px 0 rgb(0 0 0 / 0.4);
}
.num {
  font-family: 'DIN Alternate', 'Barlow', 'Rajdhani', var(--font-mono), monospace;
  font-variant-numeric: tabular-nums;
}
/* The dashboard's unit font (DIN Alternate, Barlow, Rajdhani), with the site's Archivo,
   narrowed, where none of those is installed. A shade lighter than the dashboard's #475569,
   so the unit reads at the card's scale. */
.unit {
  fill: #64748b;
  font-family: 'DIN Alternate', 'Barlow', 'Rajdhani', var(--font-sans), sans-serif;
  font-stretch: 75%;
  white-space: nowrap;
}
.unit.compact {
  font-stretch: 62%;
}
.red-glow {
  filter: drop-shadow(0 0 6px rgb(239 68 68 / 0.7));
}
</style>
