<script setup>
// A scaled replica of Reframe's workspace (dark theme) that plays one short workflow:
// open Dimensions and turn on automatic crop, add the season to the queue, then start
// the queue. The words that tell that story are Reframe's own labels (src/data/mocks/reframe.js);
// the rest are skeleton bars. Colours are Reframe's own dark tokens (DESIGN.md in the Reframe repo).
import { ref } from 'vue'
import labels from '@/data/mocks/reframe'
import MockCursor from './MockCursor.vue'
import { useMockStage, clamp01 } from './useMockStage'

// Pointer moves: [start, end, target]. Targets are element refs or the rest points.
const MOVES = [
  [0.6, 1.5, 'tabDims'],
  [1.9, 2.8, 'cropAuto'],
  [4.6, 5.8, 'addBtn'],
  [7.7, 8.6, 'navQueue'],
  [9.0, 9.8, 'startBtn'],
  [11.0, 12.4, 'rest2'],
]
const CLICKS = [1.6, 2.95, 5.95, 8.75, 9.95]
const JOB_SECONDS = 1.7
const RUN_FROM = 10

// Season list: name bar widths, and the two episodes with a note under them.
const episodes = [34, 62, 38, 40, 46, 44, 48, 36, 50, 36, 40, 78].map((w, i) => ({
  w,
  note: i === 4 ? 92 : i === 10 ? 104 : 0,
}))
const jobNames = [196, 210, 190, 204, 200, 214, 192, 206, 198, 188, 202, 220]
const tabs = [44, 54, 36, 30, 32, 46, 46, 26]
const thumbs = 10

const view = ref('workspace')
const tab = ref('summary')
const cropOn = ref(false)
const queued = ref(0)
const running = ref(false)
const frameIdx = ref(0)
const jobStates = ref(Array(12).fill('wait'))

// Writes the state for time t. Discrete state is written only when it changes, so Vue
// re-renders a few times a cycle; continuous values go straight to CSS variables.
function apply(t, clock, stage) {
  const nextView = t >= 8.8 ? 'queue' : 'workspace'
  if (view.value !== nextView) view.value = nextView
  const nextTab = t >= 1.65 ? 'dims' : 'summary'
  if (tab.value !== nextTab) tab.value = nextTab
  const nextCrop = t >= 3
  if (cropOn.value !== nextCrop) cropOn.value = nextCrop
  const nextQueued = t >= 6.05 ? Math.min(12, Math.floor((t - 6.05) / 0.12) + 1) : 0
  if (queued.value !== nextQueued) queued.value = nextQueued
  const nextRunning = t >= RUN_FROM
  if (running.value !== nextRunning) running.value = nextRunning

  const states = jobStates.value.map((_, i) => {
    const p = (t - RUN_FROM - i * JOB_SECONDS) / JOB_SECONDS
    if (!nextRunning || p < 0) return 'wait'
    return p >= 1 ? 'done' : 'run'
  })
  if (states.join() !== jobStates.value.join()) jobStates.value = states
  for (let i = 0; i < 4; i++) {
    const p = clamp01((t - RUN_FROM - i * JOB_SECONDS) / JOB_SECONDS)
    stage.style.setProperty(`--p${i}`, nextRunning ? p.toFixed(3) : '0')
  }

  // The playhead sweeps the programme on its own 4 s loop.
  const ph = (clock % 4) / 4
  stage.style.setProperty('--ph', ph.toFixed(4))
  const nextFrame = Math.min(thumbs - 1, Math.floor(ph * thumbs))
  if (frameIdx.value !== nextFrame) frameIdx.value = nextFrame
}

const { rootEl, stageEl, cursorEl, animated, stageStyle, target, start, stop, seek } = useMockStage(
  {
    designWidth: 900,
    cycle: 16,
    moves: MOVES,
    clicks: CLICKS,
    rests: {
      rest: (w, h) => ({ x: w * 0.56, y: h * 0.5 }),
      rest2: (w, h) => ({ x: w * 0.62, y: h * 0.62 }),
    },
    apply,
    still: (stage) => stage?.style.setProperty('--ph', '0.12'),
  },
)
</script>

<template>
  <div ref="rootEl" class="relative h-full w-full overflow-hidden" aria-hidden="true">
    <div ref="stageEl" class="rf" :style="stageStyle">
      <div class="rf-body">
        <!-- nav rail -->
        <nav class="rf-rail">
          <div class="rf-rail__item" :class="{ 'is-active': view === 'workspace' }">
            <svg viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M9 3v18M15 3v18" />
            </svg>
            <span class="t t-rail">{{ labels.workspace }}</span>
          </div>
          <div
            :ref="target('navQueue')"
            class="rf-rail__item"
            :class="{ 'is-active': view === 'queue' }"
          >
            <svg viewBox="0 0 24 24"><path d="M3 5h12M3 12h9M3 19h9M16 12l5 3.5-5 3.5z" /></svg>
            <span class="t t-rail">{{ labels.queue }}</span>
            <span v-if="queued" class="rf-badge">{{ queued }}</span>
          </div>
          <div class="rf-rail__item">
            <svg viewBox="0 0 24 24">
              <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
              <circle cx="16" cy="6" r="2" />
              <circle cx="10" cy="12" r="2" />
              <circle cx="18" cy="18" r="2" />
            </svg>
            <span class="b b-mu" style="width: 24px; height: 3px" />
          </div>
          <div class="rf-rail__item">
            <svg viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
            <span class="b b-mu" style="width: 24px; height: 3px" />
          </div>
          <div class="mt-auto flex flex-col items-center gap-4 pb-3">
            <span class="size-1 rounded-full bg-(--muted)" />
            <svg viewBox="0 0 24 24" class="rf-rail__icon">
              <circle cx="12" cy="12" r="9" />
              <circle cx="8" cy="10" r="1" />
              <circle cx="12" cy="7.5" r="1" />
              <circle cx="16" cy="10" r="1" />
            </svg>
            <svg viewBox="0 0 24 24" class="rf-rail__icon">
              <circle cx="12" cy="12" r="3" />
              <circle cx="12" cy="12" r="8" stroke-dasharray="3 2.3" />
            </svg>
          </div>
        </nav>

        <!-- workspace -->
        <template v-if="view === 'workspace'">
          <div class="rf-main">
            <!-- top bar -->
            <div class="rf-top">
              <span class="b b-hi" style="width: 250px; height: 9px" />
              <span class="b b-mono" style="width: 22px" />
              <span class="rf-select" style="width: 104px"
                ><span class="b b-hi" style="width: 60px"
              /></span>
              <span class="ml-auto b b-mu" style="width: 32px" />
              <span class="rf-select" style="width: 120px"
                ><span class="b b-hi" style="width: 70px"
              /></span>
              <span class="rf-dots"><i /><i /><i /></span>
            </div>
            <div class="rf-cols">
              <!-- sources -->
              <aside class="rf-sources">
                <div class="flex items-center gap-1.5 border-b border-(--hair) px-2 pb-2.5">
                  <span class="rf-btn" style="width: 66px"
                    ><span class="b b-hi" style="width: 44px"
                  /></span>
                  <span class="rf-btn" style="width: 64px"
                    ><span class="b b-hi" style="width: 44px"
                  /></span>
                  <span class="b b-mu ml-1" style="width: 10px; height: 10px" />
                </div>
                <div class="flex flex-col gap-1.5 px-3 pt-3 pb-2">
                  <div class="flex items-center gap-1.5">
                    <span class="rf-chev" />
                    <span class="b b-hi" style="width: 78px; height: 8px" />
                    <span class="b b-mu" style="width: 26px" />
                  </div>
                  <div class="flex items-center justify-between pl-3">
                    <span class="b b-mu" style="width: 58px" />
                    <span class="b b-hi" style="width: 40px" />
                  </div>
                  <div class="flex items-center gap-1 pl-3">
                    <span class="rf-warn-icon" />
                    <span class="b b-warn" style="width: 50px" />
                  </div>
                </div>
                <div class="flex flex-col px-1.5">
                  <div
                    v-for="(ep, i) in episodes"
                    :key="i"
                    class="rf-ep"
                    :class="{ 'is-selected': i === 0 }"
                  >
                    <div class="flex items-center gap-3">
                      <span class="b b-mono" style="width: 15px" />
                      <span class="b b-hi" :style="{ width: `${ep.w}px` }" />
                      <svg v-if="queued > i" viewBox="0 0 24 24" class="rf-ep__queued ml-auto">
                        <path d="M3 5h12M3 12h9M3 19h9M16 12l5 3.5-5 3.5z" />
                      </svg>
                    </div>
                    <div v-if="ep.note" class="flex items-center gap-1 pt-1.5 pl-[27px]">
                      <span class="rf-warn-icon" />
                      <span class="b b-warn" :style="{ width: `${ep.note}px` }" />
                    </div>
                  </div>
                </div>
              </aside>

              <!-- editor -->
              <section class="rf-editor">
                <div class="flex items-center justify-between border-b border-(--hair) px-3 py-2">
                  <span class="b b-mu" style="width: 120px" />
                  <span class="rf-btn rf-btn--soft" style="width: 76px"
                    ><span class="b b-hi" style="width: 56px"
                  /></span>
                </div>
                <div class="rf-tabs">
                  <span
                    v-for="(w, i) in tabs"
                    :key="i"
                    :ref="i === 1 ? target('tabDims') : undefined"
                    class="rf-tab"
                    :class="{
                      'is-active': (tab === 'summary' && i === 0) || (tab === 'dims' && i === 1),
                    }"
                  >
                    <span v-if="i < 2" class="t">{{ i ? labels.dimensions : labels.summary }}</span>
                    <span v-else class="b" :style="{ width: `${w}px` }" />
                  </span>
                </div>

                <!-- Summary tab -->
                <div v-if="tab === 'summary'" class="flex flex-col gap-3 p-4">
                  <div class="rf-card">
                    <div class="flex items-center justify-between pb-2.5">
                      <span class="b b-hi" style="width: 52px; height: 9px" />
                      <span class="b b-mu" style="width: 96px" />
                    </div>
                    <span class="b b-mu rf-caps" style="width: 30px" />
                    <div class="rf-track">
                      <span class="b b-mu" style="width: 5px" />
                      <span class="rf-lane-tick bg-(--text)" />
                      <span class="b b-hi" style="width: 30px" />
                      <span class="b b-hi ml-8" style="width: 26px" />
                      <span class="b b-mono ml-auto" style="width: 34px" />
                      <span class="b b-mu ml-auto" style="width: 26px" />
                    </div>
                    <span class="b b-mu rf-caps" style="width: 44px" />
                    <div
                      v-for="(lane, i) in ['var(--teal)', 'var(--lav)']"
                      :key="`a${i}`"
                      class="rf-track rf-track--tall"
                    >
                      <span class="b b-mu" style="width: 5px" />
                      <span class="rf-lane-tick" :style="{ background: lane }" />
                      <span class="b b-hi" :style="{ width: i ? '34px' : '46px' }" />
                      <span class="flex flex-col gap-1.5" :class="i ? 'ml-[26px]' : 'ml-3.5'">
                        <span class="b b-mu" :style="{ width: i ? '78px' : '66px' }" />
                        <span class="b b-mu" :style="{ width: i ? '60px' : '58px' }" />
                      </span>
                      <span class="b b-mono ml-auto" style="width: 40px" />
                      <span class="rf-pill" :class="{ 'rf-pill--dim': i }"
                        ><span class="b b-hi" style="width: 16px"
                      /></span>
                      <span class="b b-mu" :style="{ width: i ? '0' : '28px' }" />
                      <span class="rf-info" />
                    </div>
                    <span class="b b-mu rf-caps" style="width: 56px" />
                    <div v-for="i in 2" :key="`s${i}`" class="rf-track">
                      <span class="b b-mu" style="width: 5px" />
                      <span class="rf-lane-tick bg-(--lav)" />
                      <span class="b b-hi" style="width: 34px" />
                      <span class="b b-hi ml-[26px]" style="width: 20px" />
                      <span class="b b-mu" :style="{ width: i === 1 ? '62px' : '20px' }" />
                      <span class="rf-pill ml-auto"
                        ><span class="b b-hi" :style="{ width: i === 1 ? '28px' : '16px' }"
                      /></span>
                      <span class="rf-pill" :class="{ 'rf-pill--ghost': i === 2 }"
                        ><span class="b b-hi" :style="{ width: i === 1 ? '56px' : '28px' }"
                      /></span>
                    </div>
                  </div>
                  <div class="rf-card">
                    <span class="b b-hi mb-3" style="width: 102px; height: 9px" />
                    <div class="flex items-center gap-10 pb-2">
                      <span class="b b-mu" style="width: 28px" />
                      <span class="b b-mono" style="width: 150px" />
                    </div>
                    <div class="flex items-center gap-10 pb-3">
                      <span class="b b-mu" style="width: 26px" />
                      <span class="b b-mono" style="width: 176px" />
                    </div>
                    <span class="b b-mu mb-3 ml-2" style="width: 290px" />
                    <div class="flex gap-2 pb-2">
                      <span class="rf-pill rf-pill--lg"
                        ><span class="b b-hi" style="width: 110px"
                      /></span>
                      <span class="rf-pill rf-pill--lg"
                        ><span class="b b-hi" style="width: 82px"
                      /></span>
                    </div>
                    <div class="flex gap-2">
                      <span class="rf-pill rf-pill--lg"
                        ><span class="b b-mu" style="width: 120px"
                      /></span>
                      <span class="rf-pill rf-pill--lg"
                        ><span class="b b-mu" style="width: 72px"
                      /></span>
                    </div>
                  </div>
                  <div class="rf-card">
                    <span class="b b-hi" style="width: 40px; height: 9px" />
                  </div>
                </div>

                <!-- Dimensions tab -->
                <div v-else class="flex flex-col">
                  <div class="flex flex-col gap-2 bg-(--booth) px-4 py-3">
                    <span class="b b-mono" style="width: 360px" />
                    <span class="b b-mu ml-2" style="width: 290px" />
                  </div>
                  <div class="flex flex-col gap-3 px-4 pt-4">
                    <span class="rf-h"
                      ><span class="b b-hi" style="width: 84px; height: 9px"
                    /></span>
                    <div class="flex items-start gap-12">
                      <div class="flex flex-col gap-2.5">
                        <span class="flex items-center gap-1.5"
                          ><span class="b b-hi" style="width: 34px" /><span class="rf-info"
                        /></span>
                        <span class="rf-seg">
                          <span class="is-on"><span class="b" style="width: 10px" /></span>
                          <span><span class="b" style="width: 14px" /></span>
                          <span><span class="b" style="width: 20px" /></span>
                          <span><span class="b" style="width: 20px" /></span>
                        </span>
                      </div>
                      <div class="flex flex-col gap-2.5">
                        <span class="flex items-center gap-1.5"
                          ><span class="b b-hi" style="width: 74px" /><span class="rf-info"
                        /></span>
                        <span class="rf-toggle" />
                      </div>
                    </div>
                    <span class="rf-h mt-1"><span class="t t-h b-hi">{{ labels.crop }}</span></span>
                    <span class="flex items-center gap-1.5"
                      ><span class="t b-hi">{{ labels.cropMode }}</span><span class="rf-info"
                    /></span>
                    <span class="rf-seg rf-seg--lg">
                      <span
                        v-for="(mode, i) in labels.cropModes"
                        :key="mode"
                        :ref="i === 0 ? target('cropAuto') : undefined"
                        :class="{ 'is-on': i === 0 ? cropOn : i === 2 && !cropOn }"
                        ><span class="t">{{ mode }}</span></span
                      >
                    </span>
                    <span
                      class="b b-mono rf-detect"
                      :class="{ 'is-on': cropOn }"
                      style="width: 300px"
                    />
                    <span class="b b-mu" style="width: 160px" />
                    <div class="flex items-center gap-3">
                      <span class="b b-hi" style="width: 80px" />
                      <span class="rf-seg">
                        <span><span class="b" style="width: 12px" /></span>
                        <span class="is-on"><span class="b" style="width: 12px" /></span>
                        <span><span class="b" style="width: 12px" /></span>
                      </span>
                      <span class="rf-check" />
                      <span class="b b-hi" style="width: 46px" />
                    </div>
                    <div class="flex gap-3">
                      <div class="flex flex-1 flex-col gap-2">
                        <span class="flex justify-between"
                          ><span class="b b-hi" style="width: 46px" /><span
                            class="b b-mu"
                            style="width: 44px"
                        /></span>
                        <div class="rf-edge rf-edge--top" :class="{ 'is-on': cropOn }" />
                        <span class="flex justify-between pt-1"
                          ><span class="b b-hi" style="width: 60px" /><span
                            class="b b-mu"
                            style="width: 54px"
                        /></span>
                        <div class="rf-edge rf-edge--bottom" :class="{ 'is-on': cropOn }" />
                      </div>
                      <div class="flex flex-col gap-2" style="width: 66px">
                        <span class="b b-hi" style="width: 46px" />
                        <span class="b b-mu" style="width: 56px" />
                        <div class="rf-edge rf-edge--left" />
                      </div>
                      <div class="flex flex-col gap-2" style="width: 66px">
                        <span class="b b-hi" style="width: 52px" />
                        <span class="b b-mu" style="width: 66px" />
                        <div class="rf-edge rf-edge--right" />
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <!-- preview -->
              <aside class="rf-preview">
                <div class="flex items-center justify-between">
                  <span class="t t-h b-hi">{{ labels.preview }}</span>
                  <span class="flex gap-3"
                    ><span class="rf-icon-box" /><span class="rf-icon-box"
                  /></span>
                </div>
                <span class="b b-mu" style="width: 66px" />
                <span class="rf-seg rf-seg--full">
                  <span class="is-on"><span class="b" style="width: 28px" /></span>
                  <span><span class="b" style="width: 32px" /></span>
                  <span><span class="b" style="width: 20px" /></span>
                  <span><span class="b" style="width: 50px" /></span>
                </span>
                <span class="rf-seg">
                  <span class="is-on"><span class="b" style="width: 12px" /></span>
                  <span><span class="b" style="width: 22px" /></span>
                  <span><span class="b" style="width: 22px" /></span>
                </span>
                <div class="rf-frame">
                  <div class="rf-testcard" :style="{ '--stripe': `${frameIdx * 5}%` }" />
                  <div class="rf-timecode"><i /><i /></div>
                  <div class="rf-crop" :class="{ 'is-on': cropOn }" />
                </div>

                <div class="flex items-center justify-between pt-1">
                  <span class="t t-h b-hi">{{ labels.programme }}</span>
                  <span class="b b-mono" style="width: 84px" />
                </div>
                <div class="rf-prog">
                  <div class="rf-prog__ruler">
                    <span
                      v-for="i in 5"
                      :key="i"
                      class="b b-mono"
                      style="width: 26px; height: 3px"
                    />
                  </div>
                  <div class="rf-prog__rows">
                    <div class="rf-prog__labels">
                      <span class="b b-mono" style="width: 10px; height: 3px" />
                      <span class="b b-mono" style="width: 18px; height: 3px" />
                      <span class="b b-mono" style="width: 18px; height: 3px" />
                      <span class="b b-mono mt-1" style="width: 18px; height: 3px" />
                      <span class="b b-mono" style="width: 18px; height: 3px" />
                    </div>
                    <div class="rf-prog__lanes">
                      <div class="rf-prog__fr"><i v-for="i in 10" :key="i" /></div>
                      <span class="rf-prog__lane bg-(--teal)" />
                      <span class="rf-prog__lane bg-(--lav)" />
                      <span class="rf-prog__lane bg-(--lav) mt-1" />
                      <span class="rf-prog__lane bg-(--lav)" />
                      <div class="rf-playhead"><i /><b /></div>
                    </div>
                  </div>
                </div>
                <div class="flex items-center gap-2 pt-1">
                  <span class="rf-lane-tick bg-(--teal)" /><span
                    class="b b-hi"
                    style="width: 34px"
                  />
                  <span class="rf-lane-tick bg-(--lav)" /><span
                    class="b b-hi"
                    style="width: 26px"
                  />
                  <span class="b b-mu" style="width: 54px" />
                </div>
                <div class="flex gap-1">
                  <div
                    v-for="i in thumbs"
                    :key="i"
                    class="rf-thumb"
                    :class="{ 'is-on': frameIdx === i - 1 }"
                  >
                    <div class="rf-testcard" :style="{ '--stripe': `${(i - 1) * 5}%` }" />
                  </div>
                </div>
                <span class="b b-mu" style="width: 74px" />
                <div class="flex items-center gap-2">
                  <span class="b b-hi" style="width: 84px" />
                  <span class="rf-input" />
                  <span class="rf-btn rf-btn--soft" style="width: 34px"
                    ><span class="b b-hi" style="width: 20px"
                  /></span>
                </div>
              </aside>
            </div>

            <!-- status bar -->
            <footer class="rf-status">
              <span class="b b-mu" style="width: 74px" />
              <span class="b b-mu" style="width: 30px" />
              <span class="b b-mono" style="width: 110px" />
              <span class="flex items-center gap-1"
                ><span class="rf-info" /><span class="b b-hi" style="width: 30px"
              /></span>
              <span class="flex items-center gap-1.5">
                <span class="size-1.5 rounded-full bg-(--ok)" />
                <span class="b b-mu" :style="{ width: queued ? '78px' : '96px' }" />
              </span>
              <span class="b b-hi ml-auto" style="width: 66px" />
              <span class="rf-btn" style="width: 50px"
                ><span class="b b-hi" style="width: 34px"
              /></span>
              <span
                :ref="target('addBtn')"
                class="rf-btn rf-btn--primary"
                :class="{ 'is-pressed': queued > 0 && queued < 12 }"
                style="width: 180px"
              >
                <span class="rf-plus" /><span class="t">{{ labels.addEpisodes }}</span>
              </span>
              <span class="rf-btn rf-btn--dim" style="width: 52px"
                ><span class="b b-mu" style="width: 26px"
              /></span>
            </footer>
          </div>
        </template>

        <!-- queue -->
        <section v-else class="rf-queue">
          <div class="flex items-center gap-2.5 pb-6">
            <span class="t t-title b-hi">{{ labels.queue }}</span>
            <span class="flex items-center gap-1.5 px-2">
              <span class="rf-run-dot" :class="{ 'is-on': running }" />
              <span class="b b-hi" :style="{ width: running ? '40px' : '44px' }" />
            </span>
            <span
              :ref="target('startBtn')"
              class="rf-btn"
              :class="running ? 'rf-btn--dim' : 'rf-btn--soft'"
              style="width: 58px"
            >
              <span class="rf-play" /><span class="t b-hi">{{ labels.start }}</span>
            </span>
            <span class="rf-btn" :class="{ 'rf-btn--dim': !running }" style="width: 56px"
              ><span class="b b-hi" style="width: 26px"
            /></span>
            <span class="rf-btn" style="width: 76px"
              ><span class="b b-hi" style="width: 46px"
            /></span>
            <span class="rf-btn rf-btn--dim" style="width: 84px"
              ><span class="b b-hi" style="width: 54px"
            /></span>
            <span class="rf-btn rf-btn--danger" style="width: 78px"
              ><span class="b" style="width: 50px"
            /></span>
            <span class="b b-hi ml-auto" style="width: 62px" />
            <span class="rf-select" style="width: 110px"
              ><span class="b b-hi" style="width: 60px"
            /></span>
          </div>
          <div class="rf-jobs">
            <div v-for="(w, i) in jobNames" :key="i" class="rf-job" :class="`is-${jobStates[i]}`">
              <span class="rf-job__state" />
              <span class="b b-mono" :style="{ width: `${w}px` }" />
              <span class="b b-mu" style="width: 70px" />
              <span class="rf-job__bar"
                ><i :style="i < 4 ? { transform: `scaleX(var(--p${i}))` } : undefined"
              /></span>
            </div>
          </div>
        </section>
      </div>

      <!-- pointer -->
      <MockCursor v-if="animated" ref="cursorEl" />
    </div>
  </div>
</template>

<style scoped>
.rf {
  --ground: #101318;
  --panel: #171b22;
  --panel-hover: #232934;
  --hair: #343b47;
  --booth: #0d1014;
  --muted: #98a1b0;
  --sel: #252c38;
  --text: #e4e7ec;
  --teal: #45b5c4;
  --lav: #9a9cf0;
  --warn: #facc15;
  --ok: #4ade80;

  display: flex;
  flex-direction: column;
  background: var(--ground);
  color: var(--text);
}

/* real words: Reframe's labels, set in the site font (Reframe's Red Hat Text is not loaded
   here). The line height is the height of the bar a word replaces, so the layout keeps its
   size; the glyphs overflow it evenly. */
.t {
  display: block;
  flex: none;
  font: 500 13px/6px var(--font-sans);
  letter-spacing: 0.01em;
  white-space: nowrap;
}
.t-h {
  font-size: 14px;
  font-weight: 700;
  line-height: 9px;
}
.t-title {
  font-size: 17px;
  font-weight: 700;
  line-height: 10px;
}
.t-rail {
  font-size: 9px;
  line-height: 3px;
  font-stretch: 80%;
  color: var(--muted);
}
.rf-rail__item.is-active .t-rail {
  color: var(--text);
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
  color: rgb(228 231 236 / 0.78);
}
.b-mu {
  color: rgb(152 161 176 / 0.5);
}
.b-mono {
  color: rgb(203 208 216 / 0.62);
  border-radius: 1px;
}
.b-warn {
  color: rgb(250 204 21 / 0.75);
  height: 4px;
}
.rf-caps {
  height: 4px;
  margin: 10px 0 6px;
}

/* top bar */
.rf-top {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 34px;
  flex: none;
  padding: 0 14px;
  border-bottom: 1px solid var(--hair);
}
.rf-select {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 22px;
  padding: 0 8px;
  border: 1px solid var(--hair);
  border-radius: 4px;
}
.rf-select::after {
  content: '';
  width: 5px;
  height: 5px;
  border-right: 1.5px solid var(--muted);
  border-bottom: 1.5px solid var(--muted);
  transform: translateY(-2px) rotate(45deg);
}
.rf-dots {
  display: flex;
  gap: 2px;
}
.rf-dots i {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--muted);
}

.rf-body {
  position: relative;
  display: flex;
  flex: 1;
  min-height: 0;
}

/* nav rail */
.rf-rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  width: 50px;
  flex: none;
  padding-top: 6px;
  background: var(--panel);
  border-right: 1px solid var(--hair);
}
.rf-rail__item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  width: 42px;
  padding: 6px 0;
  border-radius: 5px;
  transition: background 0.2s;
}
.rf-rail__item.is-active {
  background: var(--sel);
}
.rf-rail__item svg,
.rf-rail__icon {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: var(--muted);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.rf-rail__item.is-active svg {
  stroke: var(--text);
}
.rf-badge {
  position: absolute;
  top: 1px;
  right: 2px;
  min-width: 14px;
  height: 12px;
  padding: 0 3px;
  border-radius: 6px;
  background: var(--text);
  color: var(--ground);
  font: 700 8px/12px var(--font-mono);
  text-align: center;
}

.rf-main {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}
.rf-cols {
  display: flex;
  flex: 1;
  min-height: 0;
}

/* sources */
.rf-sources {
  width: 182px;
  flex: none;
  padding-top: 8px;
  overflow: hidden;
  border-right: 1px solid var(--hair);
}
.rf-chev {
  width: 5px;
  height: 5px;
  border-right: 1.5px solid var(--muted);
  border-bottom: 1.5px solid var(--muted);
  transform: rotate(45deg) translate(-1px, -1px);
}
.rf-warn-icon {
  width: 0;
  height: 0;
  border-left: 3.5px solid transparent;
  border-right: 3.5px solid transparent;
  border-bottom: 6px solid var(--warn);
  opacity: 0.85;
}
.rf-ep {
  padding: 7px 6px;
  border-radius: 4px;
}
.rf-ep.is-selected {
  background: var(--sel);
}
.rf-ep__queued {
  width: 10px;
  height: 10px;
  fill: none;
  stroke: var(--muted);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  animation: pop 0.25s ease-out;
}
@keyframes pop {
  from {
    transform: scale(0.2);
    opacity: 0;
  }
}

/* buttons, pills, small controls */
.rf-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 22px;
  flex: none;
  border: 1px solid var(--hair);
  border-radius: 4px;
  transition:
    background 0.2s,
    transform 0.1s;
}
.rf-btn--soft {
  background: var(--panel-hover);
  border-color: transparent;
}
.rf-btn--dim {
  opacity: 0.45;
}
.rf-btn--primary {
  background: var(--text);
  border-color: transparent;
  color: rgb(16 19 24 / 0.8);
}
.rf-btn--primary.is-pressed {
  background: #b4bbc6;
}
.rf-btn--danger {
  border-color: rgb(248 113 113 / 0.4);
  color: rgb(252 165 165 / 0.65);
}
.rf-plus {
  position: relative;
  width: 7px;
  height: 7px;
}
.rf-plus::before,
.rf-plus::after {
  content: '';
  position: absolute;
  background: currentColor;
}
.rf-plus::before {
  inset: 3px 0;
}
.rf-plus::after {
  inset: 0 3px;
}
.rf-play {
  width: 0;
  height: 0;
  border-top: 3.5px solid transparent;
  border-bottom: 3.5px solid transparent;
  border-left: 6px solid var(--muted);
}
.rf-pill {
  display: flex;
  align-items: center;
  height: 15px;
  padding: 0 5px;
  border: 1px solid var(--hair);
  border-radius: 3px;
}
.rf-pill--dim {
  border-style: dashed;
}
.rf-pill--dim .b,
.rf-pill--ghost .b {
  color: rgb(152 161 176 / 0.5);
}
.rf-pill--ghost {
  border-color: transparent;
}
.rf-pill--lg {
  height: 22px;
  padding: 0 8px;
  border-radius: 11px;
}
.rf-info {
  width: 9px;
  height: 9px;
  flex: none;
  border: 1.5px solid var(--muted);
  border-radius: 50%;
}
.rf-icon-box {
  width: 10px;
  height: 10px;
  border: 1.5px solid var(--muted);
  border-radius: 2px;
}
.rf-toggle {
  position: relative;
  width: 26px;
  height: 14px;
  border-radius: 7px;
  background: var(--panel-hover);
  border: 1px solid var(--hair);
}
.rf-toggle::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ground);
  box-shadow: 0 0 0 1.5px var(--muted);
}
.rf-check {
  width: 11px;
  height: 11px;
  border: 1.5px solid var(--muted);
  border-radius: 2px;
}
.rf-input {
  width: 66px;
  height: 18px;
  border: 1px solid var(--hair);
  border-radius: 4px;
}
.rf-lane-tick {
  width: 2px;
  height: 11px;
  flex: none;
  border-radius: 1px;
}

/* segmented controls */
.rf-seg {
  display: flex;
  align-self: flex-start;
  padding: 2px;
  gap: 2px;
  border-radius: 5px;
  background: var(--panel);
}
.rf-seg > span {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 18px;
  padding: 0 7px;
  border-radius: 4px;
  color: rgb(152 161 176 / 0.6);
  transition:
    background 0.25s,
    color 0.25s;
}
.rf-seg > span.is-on {
  background: var(--text);
  color: rgb(16 19 24 / 0.75);
}
.rf-seg--lg > span {
  height: 22px;
  padding: 0 10px;
}
.rf-seg--full {
  align-self: stretch;
  border: 1px solid var(--hair);
  background: transparent;
  padding: 0;
  gap: 0;
}
.rf-seg--full > span {
  flex: 1;
  height: 20px;
  border-radius: 0;
  border-right: 1px solid var(--hair);
}
.rf-seg--full > span:last-child {
  border-right: 0;
}

/* editor */
.rf-editor {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}
.rf-tabs {
  display: flex;
  gap: 12px;
  padding: 0 12px;
  border-bottom: 1px solid var(--hair);
}
.rf-tab {
  position: relative;
  padding: 10px 0 9px;
  color: rgb(152 161 176 / 0.6);
  transition: color 0.2s;
}
.rf-tab.is-active {
  color: rgb(228 231 236 / 0.9);
}
.rf-tab.is-active::after {
  content: '';
  position: absolute;
  left: -4px;
  right: -4px;
  bottom: -1px;
  height: 2px;
  background: var(--text);
  animation: grow 0.25s ease-out;
}
@keyframes grow {
  from {
    transform: scaleX(0);
  }
}
.rf-card {
  display: flex;
  flex-direction: column;
  padding: 12px 12px 14px;
  border: 1px solid var(--hair);
  border-radius: 6px;
  background: rgb(23 27 34 / 0.6);
}
.rf-track {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 24px;
  border-top: 1px solid rgb(52 59 71 / 0.7);
}
.rf-track--tall {
  height: 34px;
}
.rf-h {
  display: block;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--hair);
}
.rf-detect {
  opacity: 0;
  transform: translateX(-6px);
  transition:
    opacity 0.4s 0.3s,
    transform 0.4s 0.3s;
}
.rf-detect.is-on {
  opacity: 1;
  transform: none;
}

/* zoomed crop edges: black band then picture, with the crop line on the boundary */
.rf-edge {
  position: relative;
  height: 50px;
  border: 1px solid var(--hair);
  background:
    linear-gradient(var(--booth), var(--booth)) top / 100% 40% no-repeat,
    linear-gradient(90deg, #ffff1f 50%, #1f2bff 50%);
}
.rf-edge--bottom {
  background:
    linear-gradient(var(--booth), var(--booth)) bottom / 100% 40% no-repeat,
    linear-gradient(90deg, #ffff1f 50%, #1f2bff 50%);
}
.rf-edge--left {
  height: 100%;
  min-height: 120px;
  background: linear-gradient(90deg, var(--booth) 45%, #ff2b1f 45%);
}
.rf-edge--right {
  height: 100%;
  min-height: 120px;
  background: linear-gradient(90deg, #1fffff 45%, var(--booth) 45%);
}
.rf-edge::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: 0;
  border-top: 1.5px solid var(--warn);
  opacity: 0;
  transition:
    top 0.6s cubic-bezier(0.16, 1, 0.3, 1),
    bottom 0.6s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.3s;
}
.rf-edge--top::after {
  top: 0;
}
.rf-edge--top.is-on::after {
  top: 40%;
  opacity: 1;
}
.rf-edge--bottom::after {
  bottom: 0;
}
.rf-edge--bottom.is-on::after {
  bottom: 40%;
  opacity: 1;
}
.rf-edge--left::after,
.rf-edge--right::after {
  display: none;
}

/* preview */
.rf-preview {
  display: flex;
  flex-direction: column;
  gap: 9px;
  width: 252px;
  flex: none;
  padding: 12px 12px 0;
  overflow: hidden;
  border-left: 1px solid var(--hair);
}
.rf-frame {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #000;
}
.rf-testcard {
  position: absolute;
  inset: 12% 0;
  overflow: hidden;
  background: linear-gradient(
    90deg,
    #ff2b1f 0 16.6%,
    #1fff2b 0 33.3%,
    #ffff1f 0 50%,
    #1f2bff 0 66.6%,
    #ff1fff 0 83.3%,
    #1fffff 0
  );
}
.rf-testcard::after {
  content: '';
  position: absolute;
  left: -10%;
  right: -10%;
  top: calc(18% + var(--stripe, 0%));
  height: 14%;
  background: linear-gradient(90deg, rgb(255 255 255 / 0.5), rgb(255 60 140 / 0.85));
  transform: rotate(13deg);
}
.rf-timecode {
  position: absolute;
  top: 14%;
  left: 1.5%;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  width: 34%;
  padding: 3px 4px;
  background: rgb(0 0 0 / 0.72);
}
.rf-timecode i {
  height: 4px;
  width: 100%;
  background: rgb(255 120 60 / 0.9);
}
.rf-timecode i + i {
  width: 12%;
}
.rf-crop {
  position: absolute;
  inset: 0;
  border: 1.5px dashed rgb(228 231 236 / 0.9);
  opacity: 0;
  transition:
    inset 0.7s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.3s;
}
.rf-crop.is-on {
  inset: 12% 0;
  opacity: 1;
}

/* programme */
.rf-prog__ruler {
  display: flex;
  justify-content: space-between;
  padding: 0 0 4px 40px;
  border-bottom: 1px solid var(--hair);
  margin-bottom: 4px;
}
.rf-prog__rows {
  display: flex;
  gap: 6px;
}
.rf-prog__labels {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  gap: 8px;
  width: 34px;
  padding: 2px 0;
}
.rf-prog__lanes {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  padding: 2px 0 4px;
  background: var(--booth);
}
.rf-prog__fr {
  display: flex;
  justify-content: space-between;
  height: 5px;
  padding: 0 6px;
}
.rf-prog__fr i {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--muted);
}
.rf-prog__lane {
  display: block;
  height: 5px;
}
.rf-playhead {
  position: absolute;
  top: 0;
  bottom: -10px;
  left: calc(var(--ph, 0) * 100%);
  width: 0;
  border-left: 1px solid var(--text);
}
.rf-playhead i {
  position: absolute;
  top: 1px;
  left: -4px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--text);
}
.rf-playhead b {
  position: absolute;
  bottom: -4px;
  left: -12px;
  width: 24px;
  height: 9px;
  border: 1px solid var(--hair);
  border-radius: 2px;
  background: var(--panel-hover);
}
.rf-thumb {
  position: relative;
  flex: 1;
  height: 15px;
  overflow: hidden;
  background: #000;
  outline: 1.5px solid transparent;
  outline-offset: 1px;
}
.rf-thumb .rf-testcard {
  inset: 12% 0;
}
.rf-thumb.is-on {
  outline-color: var(--text);
}

/* status bar */
.rf-status {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 36px;
  flex: none;
  padding: 0 12px;
  border-top: 1px solid var(--hair);
}

/* queue */
.rf-queue {
  flex: 1;
  min-width: 0;
  padding: 14px 14px 0;
  overflow: hidden;
}
.rf-run-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  border: 1.5px solid var(--muted);
  transition: all 0.3s;
}
.rf-run-dot.is-on {
  border-color: var(--ok);
  background: var(--ok);
  box-shadow: 0 0 6px var(--ok);
}
.rf-jobs {
  border: 1px solid var(--hair);
  border-radius: 6px;
}
.rf-job {
  display: flex;
  align-items: center;
  gap: 18px;
  height: 30px;
  padding: 0 12px;
  border-top: 1px solid rgb(52 59 71 / 0.7);
}
.rf-job:first-child {
  border-top: 0;
}
.rf-job__state {
  width: 11px;
  height: 11px;
  flex: none;
  border-radius: 50%;
  border: 1.5px solid var(--muted);
}
.rf-job.is-run .rf-job__state {
  border-color: var(--text) var(--text) var(--text) transparent;
  animation: turn 1.2s linear infinite;
}
.rf-job.is-done .rf-job__state {
  border-color: var(--ok);
  background: var(--ok);
}
.rf-job.is-done .b-mono {
  color: rgb(203 208 216 / 0.4);
}
@keyframes turn {
  to {
    transform: rotate(360deg);
  }
}
.rf-job__bar {
  width: 190px;
  height: 5px;
  margin-left: auto;
  flex: none;
  overflow: hidden;
  border-radius: 3px;
  background: var(--panel-hover);
}
.rf-job__bar i {
  display: block;
  height: 100%;
  background: var(--text);
  transform: scaleX(0);
  transform-origin: 0 50%;
}
.rf-job.is-done .rf-job__bar i {
  background: var(--ok);
}
</style>
