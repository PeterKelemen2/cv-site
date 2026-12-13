<script setup>
// A bar gauge as DotNetObd's dashboard draws it (components/dashboard/BaseBarGauge.vue
// there): labelled ticks above a rounded bar, a slate fill with a red zone at the high or
// the low end, a shine over the bar, and the unit text below. The box grows below the bar to
// fit a large unit.
import { computed } from 'vue'

const props = defineProps({
  value: { type: Number, required: true },
  min: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  redline: { type: Number, default: 80 },
  direction: { type: String, default: 'high' },
  tickStep: { type: Number, default: 50 },
  minorTickCount: { type: Number, default: 2 },
  showValue: { type: Boolean, default: false },
  // the unit text and its size in px
  unit: { type: String, default: '' },
  unitSize: { type: Number, default: 11 },
  width: { type: Number, default: 300 },
  height: { type: Number, default: 80 },
})

const W = props.width
const B = props.height
const PAD = 18
const BAR_H = Math.round(B * 0.3125)
const BAR_R = Math.max(3, Math.round(B * 0.078))
const TICK_H = Math.round(B * 0.125)
const MTICK_H = Math.round(B * 0.078)
const FS = Math.max(7, Math.round(B * 0.14))
const TOP = Math.round(FS * 1.5) + TICK_H + 4
const BOTTOM = Math.max(Math.round(FS * 1.8), Math.round(props.unitSize * 1.35))
const H = Math.max(B, TOP + BAR_H + BOTTOM + 4)
const BAR_Y = TOP + (H - TOP - BAR_H - BOTTOM) / 2
const BAR_W = W - 2 * PAD
const TICK_BOT = BAR_Y - Math.round(B * 0.0625)
const LABEL_Y = TICK_BOT - TICK_H - Math.round(FS * 0.7)
const UNIT_Y = BAR_Y + BAR_H + Math.max(Math.round(FS * 0.9), Math.round(BOTTOM / 2))

const uid = `obdbar${Math.random().toString(36).slice(2, 7)}`

const xOf = (v) =>
  PAD +
  ((Math.min(Math.max(v, props.min), props.max) - props.min) / (props.max - props.min)) * BAR_W

const ticks = []
for (let v = props.min; v <= props.max + 1e-6; v += props.tickStep) {
  const red = props.direction === 'low' ? v <= props.redline : v >= props.redline
  ticks.push({ v, x: xOf(v), red })
}
const minorTicks = []
for (let v = props.min; v < props.max; v += props.tickStep) {
  for (let k = 1; k < props.minorTickCount; k++) {
    minorTicks.push(xOf(v + (k * props.tickStep) / props.minorTickCount))
  }
}

const x = computed(() => xOf(props.value))
const inRed = computed(() =>
  props.direction === 'low' ? props.value <= props.redline : props.value >= props.redline,
)
// High: slate up to the redline, red beyond. Low: the whole fill turns red under the line.
const normalW = computed(() => {
  if (props.direction === 'low') return inRed.value ? 0 : x.value - PAD
  return Math.min(x.value, xOf(props.redline)) - PAD
})
const red = computed(() => {
  if (!inRed.value) return null
  if (props.direction === 'low') return { x: PAD, w: x.value - PAD }
  return { x: xOf(props.redline), w: x.value - xOf(props.redline) }
})
</script>

<template>
  <div class="bar" :style="{ width: `${W}px`, height: `${H}px` }">
    <svg :viewBox="`0 0 ${W} ${H}`" width="100%" height="100%" class="block">
      <defs>
        <clipPath :id="`cl-${uid}`">
          <rect :x="PAD" :y="BAR_Y" :width="BAR_W" :height="BAR_H" :rx="BAR_R" />
        </clipPath>
        <linearGradient
          :id="`n-${uid}`"
          gradientUnits="userSpaceOnUse"
          :x1="PAD"
          y1="0"
          :x2="PAD + BAR_W"
          y2="0"
        >
          <stop offset="0%" stop-color="#334155" />
          <stop offset="100%" stop-color="#64748b" />
        </linearGradient>
        <linearGradient :id="`s-${uid}`" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="rgba(255,255,255,0.10)" />
          <stop offset="50%" stop-color="rgba(255,255,255,0.03)" />
          <stop offset="100%" stop-color="rgba(0,0,0,0.15)" />
        </linearGradient>
      </defs>

      <template v-for="t in ticks" :key="t.v">
        <line
          :x1="t.x"
          :y1="TICK_BOT - TICK_H"
          :x2="t.x"
          :y2="TICK_BOT"
          :stroke="t.red ? '#ef4444' : '#94a3b8'"
          :stroke-width="t.red ? 2 : 1.5"
          stroke-linecap="round"
        />
        <text
          :x="t.x"
          :y="LABEL_Y"
          text-anchor="middle"
          dominant-baseline="central"
          :fill="t.red ? '#ef4444' : '#94a3b8'"
          :font-size="FS"
          font-weight="600"
          class="num"
        >
          {{ t.v }}
        </text>
      </template>
      <line
        v-for="mx in minorTicks"
        :key="mx"
        :x1="mx"
        :y1="TICK_BOT - MTICK_H"
        :x2="mx"
        :y2="TICK_BOT"
        stroke="#ededed"
        stroke-width="1"
        stroke-linecap="round"
      />

      <g :clip-path="`url(#cl-${uid})`">
        <rect :x="PAD" :y="BAR_Y" :width="BAR_W" :height="BAR_H" fill="#1e3a5f" />
        <rect
          v-if="normalW > 0"
          :x="PAD"
          :y="BAR_Y"
          :width="normalW"
          :height="BAR_H"
          :fill="`url(#n-${uid})`"
        />
        <rect
          v-if="red"
          :x="red.x"
          :y="BAR_Y"
          :width="red.w"
          :height="BAR_H"
          fill="#ef4444"
          class="red-glow"
        />
        <rect
          :x="Math.max(PAD, x - 2)"
          :y="BAR_Y"
          width="2"
          :height="BAR_H"
          fill="#e2e8f0"
          opacity="0.7"
        />
        <rect :x="PAD" :y="BAR_Y" :width="BAR_W" :height="BAR_H" :fill="`url(#s-${uid})`" />
      </g>

      <text
        :x="PAD"
        :y="UNIT_Y"
        dominant-baseline="central"
        :font-size="unitSize"
        font-weight="500"
        letter-spacing="0.06em"
        class="unit"
      >
        {{ unit }}
      </text>
      <text
        v-if="showValue"
        :x="PAD + BAR_W"
        :y="UNIT_Y"
        text-anchor="end"
        dominant-baseline="central"
        :fill="inRed ? '#ef4444' : '#e2e8f0'"
        :font-size="FS * 1.3"
        font-weight="700"
        class="num"
      >
        {{ Math.round(value) }}
      </text>
    </svg>
  </div>
</template>

<style scoped>
.bar {
  display: inline-flex;
  overflow: hidden;
  border: 2px solid #334155;
  border-radius: 8px;
  background: linear-gradient(180deg, #1e293b, #0f172a);
  box-shadow:
    0 6px 24px rgb(0 0 0 / 0.55),
    0 0 0 1px rgb(255 255 255 / 0.04),
    inset 0 1px 0 rgb(255 255 255 / 0.05),
    inset 0 -1px 0 rgb(0 0 0 / 0.4);
}
.num {
  font-family: 'DIN Alternate', 'Barlow', 'Rajdhani', var(--font-mono), monospace;
  font-variant-numeric: tabular-nums;
}
/* The dashboard's unit font, with Archivo narrowed where it is missing, and a shade lighter
   than its #475569 to read at the card's scale (see ObdGauge.vue). */
.unit {
  fill: #64748b;
  font-family: 'DIN Alternate', 'Barlow', 'Rajdhani', var(--font-sans), sans-serif;
  font-stretch: 75%;
  white-space: nowrap;
}
.red-glow {
  filter: drop-shadow(0 0 4px rgb(239 68 68 / 0.65));
}
</style>
