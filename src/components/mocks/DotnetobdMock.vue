<script setup>
// A scaled replica of DotNetObd's live dashboard (the Vue frontend) playing a simulated
// drive: idle, pull away through four gears, cruise, brake back to idle. The cluster and
// its colours follow the dashboard's own gauges (see obd/); the starfield behind it warps
// with the speed through the dashboard's own fan curve. The car brand's wordmark that fades
// in on the RPM face is replaced by a neutral pulse emblem. The gauges' unit text and the
// data panel's labels are the dashboard's own words (src/data/mocks/dotnetobd.js).
import { reactive, ref } from 'vue'
import labels from '@/data/mocks/dotnetobd'
import ObdGauge from './obd/ObdGauge.vue'
import ObdBarGauge from './obd/ObdBarGauge.vue'
import { useMockStage, clamp01, ease } from './useMockStage'

const CYCLE = 16

// ---- the drive -------------------------------------------------------------------------

// Upshift points (km/h) and rpm per km/h in each gear, while accelerating.
const GEARS = [
  [45, 125],
  [80, 72],
  [115, 50],
  [Infinity, 38],
]
const TOP_GEAR = 31

function speedAt(t) {
  if (t < 1) return 0
  if (t < 10.5) return 140 * (1 - Math.pow(1 - (t - 1) / 9.5, 1.6))
  if (t < 12) return 140
  if (t < 15.2) return 140 * (1 - ease((t - 12) / 3.2))
  return 0
}

function gearAt(speed) {
  return GEARS.findIndex(([upTo]) => speed < upTo)
}

function drive(t) {
  const speed = speedAt(t)
  let rpm
  let throttle
  if (t < 1 || t >= 15.2) {
    rpm = 820 + 30 * Math.sin(t * 9)
    throttle = 0
  } else if (t < 10.5) {
    const [, ratio] = GEARS[gearAt(speed)]
    rpm = Math.max(1100, speed * ratio)
    // A shift: off the throttle for a moment.
    const shifting = gearAt(speedAt(Math.max(1, t - 0.25))) !== gearAt(speed)
    throttle = shifting ? 8 : 86
  } else if (t < 12) {
    rpm = speed * TOP_GEAR
    throttle = 28
  } else {
    rpm = Math.max(850, 850 + speed * 22)
    throttle = 0
  }
  const wave = Math.sin((t / CYCLE) * Math.PI * 2)
  return {
    speed,
    rpm,
    throttle,
    maf: 2.4 + (rpm / 1000) * (throttle / 100) * 9,
    load: 14 + throttle * 0.8,
    coolant: 88 + 2 * wave,
    intake: 26 + 4 * (throttle / 100),
    fuel: 62 + 0.4 * wave,
  }
}

// The dashboard's fan curve from speed (km/h) to warp (0 to 100), smoothstep between points.
const WARP_CURVE = [
  [10, 1],
  [30, 40],
  [90, 70],
  [130, 80],
  [180, 90],
  [220, 100],
]
function warpOf(s) {
  if (s <= WARP_CURVE[0][0]) return WARP_CURVE[0][1]
  for (let i = 1; i < WARP_CURVE.length; i++) {
    const [x1, y1] = WARP_CURVE[i - 1]
    const [x2, y2] = WARP_CURVE[i]
    if (s <= x2) {
      const u = (s - x1) / (x2 - x1)
      return y1 + u * u * (3 - 2 * u) * (y2 - y1)
    }
  }
  return 100
}

// Live values, eased toward the targets like the dashboard does (time constants in ms).
const live = reactive(drive(0))
const TAU = {
  speed: 50,
  rpm: 40,
  throttle: 40,
  maf: 50,
  load: 50,
  coolant: 120,
  intake: 120,
  fuel: 200,
}
const warp = ref(1)
const snapshot = ref(0)

// ---- the starfield ---------------------------------------------------------------------

const starEl = ref(null)
const STARS = 200
const Z_MAX = 1500
const stars = Array.from({ length: STARS }, () => newStar(Math.random() * Z_MAX))
function newStar(z = Z_MAX) {
  return { x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z }
}

function drawStars(dt) {
  const canvas = starEl.value
  if (!canvas) return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const w = Math.round(canvas.clientWidth * dpr)
  const h = Math.round(canvas.clientHeight * dpr)
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w
    canvas.height = h
  }
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#05060f'
  ctx.fillRect(0, 0, w, h)
  const cx = w / 2
  const cy = h * 0.42
  // Perspective: at the far plane the field spans the canvas; nearer stars spread out.
  const half = Math.max(w, h) / 2
  const v = 18 + warp.value * 14
  ctx.lineCap = 'round'
  for (const s of stars) {
    s.z -= v * dt
    const px = cx + (s.x * half * Z_MAX) / s.z
    const py = cy + (s.y * half * Z_MAX) / s.z
    if (s.z < 1 || px < -50 || px > w + 50 || py < -50 || py > h + 50) {
      Object.assign(s, newStar())
      continue
    }
    const near = 1 - s.z / Z_MAX
    const tz = s.z + v * 0.06
    const tx = cx + (s.x * half * Z_MAX) / tz
    const ty = cy + (s.y * half * Z_MAX) / tz
    ctx.strokeStyle = `rgba(200, 220, 255, ${0.1 + near * 0.45})`
    ctx.lineWidth = (0.4 + near * 1.4) * dpr
    ctx.beginPath()
    ctx.moveTo(tx, ty)
    ctx.lineTo(px, py)
    ctx.stroke()
    ctx.fillStyle = `rgba(235, 242, 255, ${0.25 + near * 0.75})`
    ctx.beginPath()
    ctx.arc(px, py, (0.5 + near * 1.6) * dpr, 0, Math.PI * 2)
    ctx.fill()
  }
}

// ---- the loop ----------------------------------------------------------------------------

let lastClock = null
function apply(t, clock) {
  const dt = lastClock === null ? 1 : clock - lastClock
  lastClock = clock
  const target = drive(t)
  for (const key of Object.keys(TAU)) {
    // A jump (a seek, or the first frame) snaps; a frame eases.
    live[key] =
      dt <= 0 || dt > 0.25
        ? target[key]
        : live[key] + (target[key] - live[key]) * (1 - Math.exp((-dt * 1000) / TAU[key]))
  }
  warp.value = warpOf(live.speed)
  snapshot.value = Math.floor(clock * 10) % 1000
  drawStars(dt > 0 && dt < 0.25 ? dt : 0)
}

// The emblem fades in on the RPM face from 4000 to 6000 rpm, as the wordmark did.
const emblemOpacity = () => clamp01((live.rpm / 1000 - 4) / 2)

const { rootEl, stageEl, stageStyle, start, stop, seek } = useMockStage({
  designWidth: 1720,
  cycle: CYCLE,
  apply,
  fade: false,
  still: () => {
    Object.assign(live, drive(7))
    warp.value = warpOf(live.speed)
    drawStars(0)
  },
})

// The data panel's rows, two columns of five, as the dashboard writes them: "Label: value unit".
const panel = [
  ['warp', 'coolant', 'intake', 'rpm', 'speed'],
  ['throttle', 'maf', 'load', 'fuel', 'pids'],
]
const fmt = {
  warp: () => warp.value.toFixed(1),
  coolant: () => live.coolant.toFixed(1),
  intake: () => live.intake.toFixed(1),
  rpm: () => live.rpm.toFixed(0),
  speed: () => live.speed.toFixed(1),
  throttle: () => live.throttle.toFixed(1),
  maf: () => live.maf.toFixed(1),
  load: () => live.load.toFixed(1),
  fuel: () => live.fuel.toFixed(1),
  pids: () => '12',
}
</script>

<template>
  <div ref="rootEl" class="relative h-full w-full overflow-hidden bg-[#05060f]" aria-hidden="true">
    <canvas ref="starEl" class="absolute inset-0 h-full w-full" />

    <div ref="stageEl" class="obd" :style="stageStyle">
      <div class="cluster">
        <div class="flex flex-col gap-4">
          <ObdGauge
            :value="live.intake"
            :min="-10"
            :max="100"
            :redline="40"
            :tick-step="45"
            :minor-tick-count="3"
            :highlight="[90]"
            :unit="labels.gauges.intake"
            :unit-size="31"
            compact
            :size="235"
          />
          <ObdGauge
            :value="live.coolant"
            :max="180"
            :redline="105"
            :tick-step="45"
            :minor-tick-count="3"
            :highlight="[90]"
            :unit="labels.gauges.coolant"
            :unit-size="31"
            compact
            :size="235"
          />
        </div>

        <div class="flex flex-col items-center gap-4">
          <ObdBarGauge
            :value="live.throttle"
            :redline="80"
            show-value
            :unit="labels.bars.throttle"
            :unit-size="24"
          />
          <ObdGauge
            :value="live.rpm"
            :max="7"
            :multiplier="1000"
            :redline="6"
            :unit="labels.gauges.rpm"
            :size="500"
          >
            <template #default="{ cx, cy }">
              <!-- a neutral emblem in place of the car brand: a hexagon with a pulse -->
              <g :opacity="emblemOpacity()" class="emblem">
                <path
                  :d="`M ${cx} ${cy - 76} l 26 15 v 30 l -26 15 l -26 -15 v -30 z`"
                  fill="rgba(15, 23, 42, 0.6)"
                  stroke="#e2e8f0"
                  stroke-width="2.5"
                  stroke-linejoin="round"
                />
                <path
                  :d="`M ${cx - 20} ${cy - 46} h 9 l 5 -11 l 7 22 l 6 -16 l 4 5 h 9`"
                  fill="none"
                  stroke="#ff3b3b"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
            </template>
          </ObdGauge>
        </div>

        <div class="flex flex-col items-center gap-4">
          <ObdBarGauge
            :value="live.fuel"
            :redline="20"
            direction="low"
            :unit="labels.bars.fuel"
            :unit-size="24"
          />
          <ObdGauge
            :value="live.speed"
            :max="220"
            :redline="180"
            :tick-step="20"
            :minor-tick-count="4"
            :highlight="[50, 90]"
            :unit="labels.gauges.speed"
            :size="500"
          />
        </div>

        <div class="flex flex-col gap-4">
          <ObdGauge
            :value="live.maf"
            :max="100"
            :redline="80"
            :tick-step="20"
            :minor-tick-count="2"
            :unit="labels.gauges.maf"
            :unit-size="31"
            compact
            :decimals="2"
            :size="235"
          />
          <ObdGauge
            :value="live.throttle"
            :max="100"
            :redline="80"
            :tick-step="20"
            :minor-tick-count="2"
            :unit="labels.gauges.throttle"
            :unit-size="31"
            compact
            :size="235"
          />
        </div>
      </div>

      <!-- the data panel: connection, snapshot time and the raw values -->
      <div class="panel">
        <div class="flex items-center gap-3">
          <span class="pill"><i />{{ labels.status }}</span>
          <span class="num muted">{{ snapshot }} {{ labels.ms }}</span>
        </div>
        <div class="grid grid-cols-2 gap-x-10 gap-y-[7px]">
          <div v-for="(col, c) in panel" :key="c" class="flex flex-col gap-[7px]">
            <span v-for="key in col" :key="key" class="num muted"
              >{{ labels.panel[key][0] }}: {{ fmt[key]() }} {{ labels.panel[key][1] }}</span
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.obd {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding: 12px 24px 16px;
}
.cluster {
  display: flex;
  align-items: flex-end;
  gap: 24px;
}
.panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 14px 20px;
  border-radius: 12px;
  background: rgb(5 6 15 / 0.55);
  backdrop-filter: blur(4px);
}
.pill {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #4ade80;
  font-family: 'Barlow', 'Rajdhani', var(--font-mono), monospace;
  font-size: 24px;
  letter-spacing: 0.03em;
  white-space: nowrap;
}
.pill i {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 6px #4ade80;
}
.num {
  font-family: 'Barlow', 'Rajdhani', var(--font-mono), monospace;
  font-size: 24px;
  line-height: 1.2;
  white-space: nowrap;
  letter-spacing: 0.06em;
  font-variant-numeric: tabular-nums;
}
.muted {
  color: #94a3b8;
}
.emblem {
  filter: drop-shadow(0 0 6px rgb(226 232 240 / 0.35));
}
</style>
