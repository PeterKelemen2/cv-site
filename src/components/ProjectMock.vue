<script setup>
// Placeholder motion mockups of each project's UI. Skeleton shapes only, no text:
// they stand in for real screen recordings while the card layout is tuned.
import { computed } from 'vue'
import MiniGauge from '@/components/MiniGauge.vue'
import DownloadProgress from '@/components/DownloadProgress.vue'

const props = defineProps({
  variant: { type: String, required: true },
  colors: { type: Array, required: true },
})

const accentVars = computed(() => ({
  '--c0': props.colors[0],
  '--c1': props.colors[Math.floor(props.colors.length / 2)],
  '--c2': props.colors[props.colors.length - 1],
}))

// Seamless looping signal for the OBD chart: every period divides the 200-unit tile.
const chartPath = computed(() => {
  const points = []
  for (let x = 0; x <= 400; x += 4) {
    const y =
      32 -
      14 * Math.sin((x / 200) * Math.PI * 2) -
      7 * Math.sin((x / 50) * Math.PI * 2 + 1) -
      3 * Math.sin((x / 20) * Math.PI * 2)
    points.push(`${x},${y.toFixed(1)}`)
  }
  return `M ${points.join(' L ')}`
})

const modTypes = [
  'var(--c0)',
  'var(--c1)',
  'var(--c2)',
  'var(--c0)',
  'var(--c2)',
  'var(--c1)',
  'var(--c0)',
  'var(--c1)',
  'var(--c2)',
  'var(--c0)',
]
</script>

<template>
  <div
    class="mock flex h-full flex-col overflow-hidden rounded-lg border border-gray-700/60 bg-gray-950/70 shadow-2xl shadow-black/40"
    :style="accentVars"
    aria-hidden="true"
  >
    <!-- window chrome -->
    <div class="flex items-center gap-1.5 border-b border-gray-800 bg-gray-900/80 px-3 py-2">
      <span class="size-2 rounded-full bg-gray-700" />
      <span class="size-2 rounded-full bg-gray-700" />
      <span class="size-2 rounded-full bg-gray-700" />
      <span class="sk mx-auto w-24" />
    </div>

    <div class="relative flex-1 p-3">
      <!-- Reframe: season list applying one setup, crop preview, encode queue -->
      <div v-if="variant === 'reframe'" class="grid h-full grid-cols-[32%_1fr] gap-3">
        <div class="flex min-h-0 flex-col gap-1.5 overflow-hidden">
          <span class="sk w-1/2 mb-1" />
          <div
            v-for="i in 14"
            :key="i"
            class="season-row flex items-center gap-2 rounded px-1.5 py-1"
            :style="{ animationDelay: `${i * 0.45}s` }"
          >
            <span class="season-dot size-1.5 shrink-0 rounded-full bg-gray-700" />
            <span class="sk flex-1" />
          </div>
        </div>
        <div class="flex min-h-0 flex-col gap-3">
          <div class="frame relative aspect-video shrink-0 overflow-hidden rounded bg-gray-900">
            <div class="scene absolute inset-0" />
            <div class="letterbox absolute inset-x-0 top-0 bg-black" />
            <div class="letterbox absolute inset-x-0 bottom-0 bg-black" />
            <div class="crop-box absolute inset-x-1" />
            <div class="magnifier absolute size-9 rounded-full" />
          </div>
          <div class="flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden">
            <div v-for="i in 12" :key="i" class="flex shrink-0 items-center gap-2">
              <span class="h-3 w-8 shrink-0 rounded-sm border border-gray-700" />
              <span class="sk" :style="{ width: `${30 + ((i * 37) % 45)}%` }" />
              <span
                class="track-flag ml-auto size-2 shrink-0 rounded-sm"
                :style="{ animationDelay: `${i * 0.5}s` }"
              />
            </div>
          </div>
          <div class="flex flex-col gap-1.5">
            <div v-for="(d, i) in [5.5, 8, 11]" :key="i" class="flex items-center gap-2">
              <span class="sk w-12 shrink-0" />
              <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-800">
                <div class="fill h-full rounded-full" :style="{ animationDuration: `${d}s` }" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- VortexDL: paste a link, pick a quality, watch the job -->
      <div v-else-if="variant === 'vortexdl'" class="flex h-full flex-col gap-3">
        <div class="flex gap-2">
          <div
            class="flex flex-1 items-center gap-0.5 rounded-md border border-gray-700 bg-gray-900 px-2.5 py-2"
          >
            <span class="typing sk" />
            <span class="caret h-3 w-px bg-gray-300" />
          </div>
          <span class="go-btn w-16 rounded-md" />
        </div>
        <div class="relative flex gap-1.5">
          <span v-for="i in 5" :key="i" class="h-5 flex-1 rounded-full border border-gray-700" />
          <span class="chip-pick absolute inset-y-0 left-0 rounded-full" />
        </div>
        <div class="rounded-md border border-gray-800 bg-gray-900/70 p-3">
          <DownloadProgress />
        </div>
        <div class="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden">
          <div v-for="i in 10" :key="i" class="flex shrink-0 items-center gap-2">
            <span class="thumb h-6 w-10 shrink-0 rounded" />
            <div class="flex flex-1 flex-col gap-1">
              <span class="sk w-3/4" />
              <span class="sk w-1/3 opacity-60" />
            </div>
            <span class="size-1.5 rounded-full bg-emerald-500/80" />
          </div>
        </div>
      </div>

      <!-- BlackBox Mod Manager: load order shuffle, staged deploy pipeline -->
      <div v-else-if="variant === 'bmm'" class="grid h-full grid-cols-[1fr_38%] gap-3">
        <div class="flex min-h-0 flex-col gap-1.5 overflow-hidden">
          <span class="sk w-1/3 mb-1" />
          <div
            v-for="(type, i) in modTypes"
            :key="i"
            class="mod-row flex h-7 shrink-0 items-center gap-2 rounded border border-gray-800 bg-gray-900 px-2"
            :class="{ 'swap-down': i === 1, 'swap-up': i === 2 }"
          >
            <span
              class="size-2.5 shrink-0 rounded-sm border"
              :style="{ borderColor: type, background: i === 4 ? 'transparent' : type }"
            />
            <span class="sk flex-1" />
            <span class="h-2 w-6 shrink-0 rounded-sm opacity-70" :style="{ background: type }" />
          </div>
        </div>
        <div class="flex flex-col gap-3 rounded-md border border-gray-800 bg-gray-900/60 p-3">
          <span class="sk w-2/3" />
          <div class="relative flex flex-1 flex-col justify-around pl-1">
            <span class="absolute top-2 bottom-2 left-[0.6rem] w-px bg-gray-800" />
            <div
              v-for="i in 4"
              :key="i"
              class="relative flex items-center gap-2.5"
              :style="{ '--step-delay': `${(i - 1) * 0.9}s` }"
            >
              <span class="step-dot size-2.5 shrink-0 rounded-full border border-gray-600" />
              <span class="sk flex-1" />
            </div>
          </div>
          <span class="deploy-btn h-6 rounded-md" />
        </div>
      </div>

      <!-- DotNetObd: live gauge, value tiles, streaming chart, poll groups -->
      <div v-else-if="variant === 'dotnetobd'" class="grid h-full grid-cols-[40%_1fr] gap-3">
        <div
          class="flex items-center justify-center rounded-md border border-gray-800 bg-gray-900/60 p-2"
        >
          <MiniGauge />
        </div>
        <div class="flex min-h-0 flex-col gap-3">
          <div class="grid grid-cols-3 gap-2">
            <div
              v-for="i in 3"
              :key="i"
              class="flex flex-col gap-1.5 rounded border border-gray-800 bg-gray-900/60 p-2"
            >
              <span class="sk w-1/2" />
              <span
                class="tile-value h-2.5 rounded-sm"
                :style="{ animationDelay: `${i * -0.7}s` }"
              />
            </div>
          </div>
          <div
            class="relative min-h-16 flex-1 overflow-hidden rounded border border-gray-800 bg-gray-900/60"
          >
            <div class="chart-grid absolute inset-0" />
            <svg
              viewBox="0 0 400 60"
              preserveAspectRatio="none"
              class="chart-line absolute inset-y-0 left-0 h-full w-[200%]"
            >
              <path
                :d="chartPath"
                fill="none"
                stroke="var(--c2)"
                stroke-width="1.5"
                vector-effect="non-scaling-stroke"
              />
            </svg>
          </div>
          <div class="flex gap-2">
            <div
              v-for="i in 4"
              :key="i"
              class="flex flex-1 items-center gap-1.5 rounded-full border border-gray-800 px-2 py-1"
            >
              <span
                class="poll-dot size-1.5 rounded-full"
                :style="{ animationDuration: `${0.4 + i * 0.35}s` }"
              />
              <span class="sk flex-1" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sk {
  display: block;
  height: 6px;
  border-radius: 3px;
  background: rgb(75 85 99 / 0.55);
}

/* ---------- Reframe ---------- */
.season-row {
  animation: season-apply 4.5s ease-in-out infinite;
}
.season-row .season-dot {
  animation: season-dot 4.5s ease-in-out infinite;
  animation-delay: inherit;
}
@keyframes season-apply {
  0%,
  100% {
    background: transparent;
  }
  8% {
    background: color-mix(in srgb, var(--c0) 22%, transparent);
  }
  20% {
    background: transparent;
  }
}
@keyframes season-dot {
  0%,
  6% {
    background: rgb(55 65 81);
  }
  10%,
  80% {
    background: var(--c0);
  }
  100% {
    background: rgb(55 65 81);
  }
}

.scene {
  background:
    radial-gradient(
      40% 50% at 30% 60%,
      color-mix(in srgb, var(--c0) 55%, transparent),
      transparent
    ),
    radial-gradient(
      35% 45% at 72% 40%,
      color-mix(in srgb, var(--c2) 50%, transparent),
      transparent
    ),
    linear-gradient(160deg, #1e293b, #0f172a);
  animation: scene-pan 9s ease-in-out infinite alternate;
}
@keyframes scene-pan {
  to {
    transform: scale(1.12) translateX(-4%);
  }
}
.letterbox {
  height: 12%;
}
.crop-box {
  border: 1.5px dashed var(--c1);
  border-radius: 2px;
  animation: crop-detect 4s ease-in-out infinite;
}
@keyframes crop-detect {
  0%,
  15% {
    top: 2%;
    bottom: 2%;
    opacity: 0.4;
  }
  45%,
  85% {
    top: 12%;
    bottom: 12%;
    opacity: 1;
  }
  100% {
    top: 2%;
    bottom: 2%;
    opacity: 0.4;
  }
}
.magnifier {
  border: 1.5px solid rgb(229 231 235 / 0.8);
  background: radial-gradient(circle, rgb(255 255 255 / 0.08), transparent 70%);
  box-shadow: 0 0 12px rgb(0 0 0 / 0.6);
  top: 12%;
  translate: -50% -50%;
  animation: magnify 6s ease-in-out infinite;
}
@keyframes magnify {
  0%,
  100% {
    left: 15%;
  }
  50% {
    left: 85%;
  }
}
.fill {
  width: 0;
  background: linear-gradient(to right, var(--c0), var(--c2));
  animation-name: fill-up;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}
@keyframes fill-up {
  0% {
    width: 0;
  }
  90%,
  100% {
    width: 100%;
  }
}

/* a track flag (default, forced) toggling, as in the track editor */
.track-flag {
  border: 1px solid var(--c1);
  animation: flag-toggle 3s steps(1) infinite;
}
@keyframes flag-toggle {
  50% {
    background: var(--c1);
  }
}

/* ---------- VortexDL ---------- */
.typing {
  width: 0;
  background: rgb(156 163 175 / 0.7);
  animation: typing 6.3s steps(18) infinite;
}
@keyframes typing {
  0% {
    width: 0;
  }
  35%,
  100% {
    width: 70%;
  }
}
.caret {
  animation: blink 1s steps(1) infinite;
}
@keyframes blink {
  50% {
    opacity: 0;
  }
}
.go-btn {
  background: linear-gradient(to right, var(--c0), var(--c1));
  animation: go-pulse 6.3s ease-in-out infinite;
}
@keyframes go-pulse {
  0%,
  36%,
  44%,
  100% {
    filter: brightness(0.75);
    transform: scale(1);
  }
  40% {
    filter: brightness(1.3);
    transform: scale(0.94);
  }
}
.chip-pick {
  /* 5 chips, 4 gaps of 0.375rem */
  width: calc((100% - 1.5rem) / 5);
  background: color-mix(in srgb, var(--c1) 35%, transparent);
  border: 1px solid var(--c1);
  animation: chip-pick 6.3s ease-in-out infinite;
}
@keyframes chip-pick {
  0%,
  45% {
    transform: translateX(0);
  }
  55%,
  70% {
    transform: translateX(calc(200% + 0.75rem));
  }
  80%,
  100% {
    transform: translateX(calc(100% + 0.375rem));
  }
}
.thumb {
  background: linear-gradient(135deg, color-mix(in srgb, var(--c2) 45%, #111827), #1f2937);
}

/* ---------- BlackBox Mod Manager ---------- */
.swap-down {
  animation: swap-down 5s ease-in-out infinite;
}
.swap-up {
  animation: swap-up 5s ease-in-out infinite;
}
/* row height 1.75rem + gap 0.375rem */
@keyframes swap-down {
  0%,
  20%,
  100% {
    transform: none;
  }
  35%,
  75% {
    transform: translateY(2.125rem);
    box-shadow: 0 6px 16px rgb(0 0 0 / 0.5);
  }
  90% {
    transform: none;
  }
}
@keyframes swap-up {
  0%,
  20%,
  100% {
    transform: none;
  }
  35%,
  75% {
    transform: translateY(-2.125rem);
  }
  90% {
    transform: none;
  }
}
.swap-down {
  position: relative;
  z-index: 1;
}
.step-dot {
  animation: step-on 5s ease-in-out infinite;
  animation-delay: var(--step-delay);
}
@keyframes step-on {
  0%,
  5% {
    background: transparent;
    border-color: rgb(75 85 99);
    box-shadow: none;
  }
  12%,
  70% {
    background: var(--c0);
    border-color: var(--c0);
    box-shadow: 0 0 8px var(--c0);
  }
  85%,
  100% {
    background: transparent;
    border-color: rgb(75 85 99);
    box-shadow: none;
  }
}
.deploy-btn {
  background: linear-gradient(
    110deg,
    var(--c0) 30%,
    color-mix(in srgb, var(--c0) 40%, white) 50%,
    var(--c2) 70%
  );
  background-size: 250% 100%;
  animation: shimmer 2.5s linear infinite;
  opacity: 0.85;
}
@keyframes shimmer {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: -150% 0;
  }
}

/* ---------- DotNetObd ---------- */
.tile-value {
  background: linear-gradient(to right, var(--c0), var(--c2));
  animation: tile-value 2.1s ease-in-out infinite alternate;
}
@keyframes tile-value {
  from {
    width: 35%;
  }
  to {
    width: 90%;
  }
}
.chart-grid {
  background-image:
    linear-gradient(rgb(55 65 81 / 0.35) 1px, transparent 1px),
    linear-gradient(90deg, rgb(55 65 81 / 0.35) 1px, transparent 1px);
  background-size:
    100% 25%,
    12.5% 100%;
}
.chart-line {
  animation: chart-scroll 6s linear infinite;
}
@keyframes chart-scroll {
  to {
    transform: translateX(-50%);
  }
}
.poll-dot {
  background: var(--c1);
  animation: poll 1s ease-in-out infinite;
}
@keyframes poll {
  50% {
    opacity: 0.2;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mock *,
  .mock *::before {
    animation: none !important;
  }
  .typing {
    width: 70%;
  }
  .fill {
    width: 60%;
  }
}
</style>
