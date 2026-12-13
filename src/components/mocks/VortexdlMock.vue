<script setup>
// A scaled replica of VortexDL's download page (dark theme) that plays one short
// workflow: paste a link, pick 1080p, start the download, watch the job come in and
// fill, then save the file. Words are skeleton bars. Colours are VortexDL's own dark
// tokens (DESIGN.md in the VortexDL repo): lead, panes, the navy form, the three app
// glasses (cobalt, amber, ruby), and each job pane washed in its thumbnail's colours.
import { ref } from 'vue'
import MockCursor from './MockCursor.vue'
import { useMockStage, clamp01 } from './useMockStage'

const CYCLE = 14.5
const MOVES = [
  [0.5, 1.3, 'paste'],
  [1.8, 2.5, 'quality'],
  [2.9, 3.6, 'startBtn'],
  [4.3, 5.4, 'rest2'],
  [9.7, 10.5, 'saveBtn'],
  [11.8, 12.9, 'rest3'],
]
const CLICKS = [1.4, 2.6, 3.7, 10.6]
const SUBMIT = 3.75
const META = 4.5
const DONE = 9.4
const TOAST_FROM = 10.75
const TOAST_TO = 13.2

// Video qualities: Best, 2160p, 1080p, 720p, 480p, 360p (label bar widths).
const qualities = [24, 30, 30, 26, 26, 26]

const linked = ref(false)
const quality = ref(0)
const submitting = ref(false)
const jobA = ref('none')
const saving = ref(false)
const toast = ref(false)

function set(r, v) {
  if (r.value !== v) r.value = v
}

function apply(t, clock, stage) {
  set(linked, t >= 1.45 && t < SUBMIT + 0.15)
  set(quality, t >= 2.65 ? 2 : 0)
  set(submitting, t >= 3.7 && t < 3.95)
  set(jobA, t < SUBMIT ? 'none' : t < META ? 'start' : t < DONE ? 'down' : 'ready')
  set(saving, t >= 10.6 && t < 10.85)
  set(toast, t >= TOAST_FROM && t < TOAST_TO)

  // The new job fills over its download; the playlist below creeps along.
  stage.style.setProperty('--pa', clamp01((t - META) / (DONE - META)).toFixed(4))
  stage.style.setProperty('--pb', (0.14 + 0.08 * (t / CYCLE)).toFixed(4))
}

const { rootEl, stageEl, cursorEl, animated, rootStyle, stageStyle, target, start, stop, seek } =
  useMockStage({
    designWidth: 960,
    // the download form ends at 557: keep it and its Download button in view
    minHeight: 590,
    cycle: CYCLE,
    moves: MOVES,
    clicks: CLICKS,
    rests: {
      rest: (w, h) => ({ x: w * 0.3, y: h * 0.12 }),
      rest2: (w, h) => ({ x: w * 0.74, y: Math.min(h * 0.4, 300) }),
      rest3: (w, h) => ({ x: w * 0.82, y: Math.min(h * 0.55, 380) }),
    },
    apply,
    still: (stage) => {
      linked.value = false
      jobA.value = 'down'
      stage?.style.setProperty('--pa', '0.62')
      stage?.style.setProperty('--pb', '0.18')
    },
  })
</script>

<template>
  <div
    ref="rootEl"
    class="relative h-full w-full overflow-hidden md:pt-(--mock-min-h)"
    :style="rootStyle"
    aria-hidden="true"
  >
    <div ref="stageEl" class="vx" :style="stageStyle">
      <!-- header -->
      <header class="vx-head">
        <svg viewBox="0 0 24 24" class="size-[22px]">
          <rect width="24" height="24" rx="4" fill="#0e0f12" />
          <rect x="2.5" y="2.5" width="8.75" height="8.75" rx="1.5" fill="#1e4fa8" />
          <rect x="12.75" y="2.5" width="8.75" height="8.75" rx="1.5" fill="#e8a317" />
          <rect x="2.5" y="12.75" width="8.75" height="8.75" rx="1.5" fill="#a3122a" />
          <rect x="12.75" y="12.75" width="8.75" height="8.75" rx="1.5" fill="#f3f1ec" />
        </svg>
        <span class="b b-ink" style="width: 68px; height: 10px" />
        <nav class="ml-6 flex h-full items-stretch gap-6">
          <span class="vx-nav is-active">
            <svg viewBox="0 0 24 24" class="vx-ico">
              <path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5" />
            </svg>
            <span class="b" style="width: 54px" />
          </span>
          <span class="vx-nav">
            <svg viewBox="0 0 24 24" class="vx-ico">
              <circle cx="12" cy="12" r="3" />
              <circle cx="12" cy="12" r="8" stroke-dasharray="3.2 2.1" />
            </svg>
            <span class="b" style="width: 50px" />
          </span>
        </nav>
        <span class="vx-avatar ml-auto"
          ><span class="b b-ink" style="width: 7px; height: 8px"
        /></span>
      </header>

      <main class="vx-main">
        <!-- the form: where a download starts -->
        <div class="vx-window self-start">
          <section class="vx-pane vx-cobalt">
            <span class="b b-ink" style="width: 104px; height: 14px" />
            <span class="b b-form-muted mt-[7px]" style="width: 262px" />

            <span class="b b-ink mt-[16px]" style="width: 118px" />
            <div class="vx-field mt-[7px]">
              <span class="vx-link b b-ink" :class="{ 'is-on': linked }" />
              <span v-if="!linked" class="b b-faint" style="width: 38px" />
              <span :ref="target('paste')" class="vx-chip ml-auto">
                <svg viewBox="0 0 24 24" class="vx-ico">
                  <rect x="8" y="2" width="8" height="4" rx="1" />
                  <path d="M16 4h2a2 2 0 0 1 2 2v4M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" />
                  <rect x="12" y="12" width="9" height="9" rx="1" />
                </svg>
                <span class="b b-ink" style="width: 34px" />
              </span>
            </div>

            <div class="vx-seg vx-seg--lg mt-[12px]">
              <span class="is-on">
                <svg viewBox="0 0 24 24" class="vx-ico">
                  <rect x="2" y="6" width="14" height="12" rx="2" />
                  <path d="M22 8l-6 4 6 4z" />
                </svg>
                <span class="b" style="width: 34px" />
              </span>
              <span>
                <svg viewBox="0 0 24 24" class="vx-ico">
                  <path d="M9 18V5l12-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="18" cy="16" r="3" />
                </svg>
                <span class="b" style="width: 34px" />
              </span>
            </div>

            <span class="b b-ink mt-[12px]" style="width: 46px" />
            <div class="vx-seg mt-[7px]">
              <span
                v-for="(w, i) in qualities"
                :key="i"
                :ref="i === 2 ? target('quality') : undefined"
                :class="{ 'is-on': quality === i }"
              >
                <span class="b" :style="{ width: `${w}px` }" />
              </span>
            </div>

            <div class="mt-[12px] grid grid-cols-2 gap-3">
              <div class="flex flex-col gap-[7px]">
                <span class="b b-ink" style="width: 72px" />
                <span class="vx-select"><span class="b b-ink" style="width: 70px" /></span>
              </div>
              <div class="flex flex-col gap-[7px]">
                <span class="b b-ink" style="width: 46px" />
                <span class="vx-select"><span class="b b-ink" style="width: 74px" /></span>
              </div>
            </div>

            <span class="vx-more mt-[12px]"><span class="b b-ink" style="width: 82px" /></span>

            <span
              :ref="target('startBtn')"
              class="vx-btn vx-btn--primary vx-btn--lg mt-[12px]"
              :class="{ 'is-pressed': submitting }"
            >
              <svg viewBox="0 0 24 24" class="vx-ico">
                <path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5" />
              </svg>
              <span class="b" style="width: 104px" />
            </span>

            <div class="mt-[12px] flex items-center gap-2.5">
              <span class="vx-check" />
              <span class="b b-ink" style="width: 250px" />
            </div>
          </section>
        </div>

        <!-- your downloads -->
        <div class="vx-window vx-queue">
          <div class="vx-bar">
            <div class="flex items-center gap-3">
              <span class="b b-ink" style="width: 116px; height: 9px" />
              <span class="b b-bar-muted ml-auto" style="width: 92px" />
              <span class="flex items-center gap-1.5">
                <span class="vx-live" />
                <span class="b b-bar-muted" style="width: 22px" />
              </span>
            </div>
            <div class="vx-tabs">
              <span class="is-active"><span class="b" style="width: 16px" /></span>
              <span><span class="b" style="width: 38px" /></span>
              <span><span class="b" style="width: 50px" /></span>
              <span><span class="b" style="width: 38px" /></span>
            </div>
          </div>

          <!-- the new job: slides in on Start download -->
          <div class="vx-slot" :class="{ 'is-open': jobA !== 'none' }">
            <div class="min-h-0">
              <article class="vx-pane vx-job" :class="{ 'is-new': jobA !== 'none' }">
                <div
                  class="vx-wash wash-a"
                  :class="{ 'is-on': jobA === 'down' || jobA === 'ready' }"
                />
                <div v-if="jobA === 'down'" class="vx-unlit" style="left: calc(var(--pa) * 100%)" />
                <div class="vx-job__body" style="--job-muted: #dab4a4">
                  <div class="flex items-start gap-3">
                    <div class="vx-thumb">
                      <div
                        class="vx-art art-a"
                        :class="{ 'is-on': jobA === 'down' || jobA === 'ready' }"
                      />
                      <svg v-if="jobA === 'start'" viewBox="0 0 24 24" class="vx-ico vx-ico--lg">
                        <rect x="2" y="6" width="14" height="12" rx="2" />
                        <path d="M22 8l-6 4 6 4z" />
                      </svg>
                    </div>
                    <div class="flex min-w-0 flex-1 flex-col">
                      <div class="flex items-center gap-1.5">
                        <template v-if="jobA === 'ready'">
                          <svg viewBox="0 0 24 24" class="vx-ico vx-ok">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M8.5 12l2.5 2.5 4.5-5" />
                          </svg>
                          <span class="b b-ok" style="width: 132px" />
                        </template>
                        <template v-else-if="jobA === 'down'">
                          <svg viewBox="0 0 24 24" class="vx-ico vx-amber">
                            <path
                              d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5"
                            />
                          </svg>
                          <span class="b b-amber" style="width: 72px" />
                          <span class="b b-amber" style="width: 26px" />
                          <span class="b b-ink ml-auto" style="width: 44px" />
                        </template>
                        <template v-else>
                          <svg viewBox="0 0 24 24" class="vx-ico vx-amber vx-spin">
                            <path d="M21 12a9 9 0 1 1-6.2-8.6" />
                          </svg>
                          <span class="b b-amber" style="width: 50px" />
                        </template>
                      </div>
                      <span
                        class="b b-ink b-title mt-[7px]"
                        :style="{ width: jobA === 'start' ? '262px' : '150px' }"
                      />
                      <span
                        v-if="jobA !== 'start'"
                        class="b b-job-muted mt-[7px]"
                        :style="{ width: jobA === 'ready' ? '168px' : '40px' }"
                      />
                    </div>
                  </div>
                  <div v-if="jobA !== 'ready'" class="mt-3">
                    <div class="vx-progress"><i style="width: calc(var(--pa) * 100%)" /></div>
                    <span class="b b-muted mt-[7px]" style="width: 128px" />
                  </div>
                  <div class="vx-actions">
                    <span
                      v-if="jobA === 'ready'"
                      :ref="target('saveBtn')"
                      class="vx-btn vx-btn--primary"
                      :class="{ 'is-pressed': saving }"
                    >
                      <svg viewBox="0 0 24 24" class="vx-ico">
                        <path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5" />
                      </svg>
                      <span class="b" style="width: 50px" />
                    </span>
                    <span v-else class="vx-btn vx-btn--outline">
                      <svg viewBox="0 0 24 24" class="vx-ico vx-ruby">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                      <span class="b b-ruby" style="width: 38px" />
                    </span>
                    <span class="vx-details ml-auto"
                      ><span class="b b-ink" style="width: 40px" /><i
                    /></span>
                    <svg v-if="jobA === 'ready'" viewBox="0 0 24 24" class="vx-ico vx-trash">
                      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
                    </svg>
                  </div>
                </div>
              </article>
            </div>
          </div>

          <!-- a playlist, still downloading -->
          <article class="vx-pane vx-job">
            <div class="vx-wash wash-b is-on" />
            <div class="vx-unlit" style="left: calc(var(--pb) * 100%)" />
            <div class="vx-job__body" style="--job-muted: #9dc4d8">
              <div class="flex items-start gap-3">
                <div class="vx-thumb"><div class="vx-art art-b is-on" /></div>
                <div class="flex min-w-0 flex-1 flex-col">
                  <div class="flex items-center gap-1.5">
                    <svg viewBox="0 0 24 24" class="vx-ico vx-amber">
                      <path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5" />
                    </svg>
                    <span class="b b-amber" style="width: 72px" />
                    <span class="b b-amber" style="width: 22px" />
                    <span class="b b-ink ml-auto" style="width: 48px" />
                  </div>
                  <span class="b b-ink b-title mt-[7px]" style="width: 196px" />
                  <span class="b b-job-muted mt-[7px]" style="width: 64px" />
                </div>
              </div>
              <div class="mt-3">
                <div class="vx-progress"><i style="width: calc(var(--pb) * 100%)" /></div>
                <span class="b b-muted mt-[7px]" style="width: 206px" />
              </div>
              <div class="vx-actions">
                <span class="vx-btn vx-btn--outline">
                  <svg viewBox="0 0 24 24" class="vx-ico vx-ruby">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                  <span class="b b-ruby" style="width: 38px" />
                </span>
                <span class="vx-details ml-auto"
                  ><span class="b b-ink" style="width: 40px" /><i
                /></span>
              </div>
            </div>
          </article>

          <!-- saved to a server folder -->
          <article class="vx-pane vx-job">
            <div class="vx-wash wash-c is-on" />
            <div class="vx-job__body" style="--job-muted: #d5b2c8">
              <div class="flex items-start gap-3">
                <div class="vx-thumb"><div class="vx-art art-c is-on" /></div>
                <div class="flex min-w-0 flex-1 flex-col">
                  <div class="flex items-center gap-1.5">
                    <svg viewBox="0 0 24 24" class="vx-ico vx-ok">
                      <path d="M3 13h18M5 13l2-7h10l2 7v5H5z" />
                    </svg>
                    <span class="b b-ok" style="width: 118px" />
                  </div>
                  <span class="b b-ink b-title mt-[7px]" style="width: 138px" />
                  <span class="b b-job-muted mt-[7px]" style="width: 176px" />
                  <span class="mt-[7px] flex items-center gap-1.5">
                    <svg viewBox="0 0 24 24" class="vx-ico vx-ico--sm">
                      <path
                        d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
                      />
                    </svg>
                    <span class="b b-muted" style="width: 150px" />
                  </span>
                </div>
              </div>
              <div class="vx-actions">
                <span class="vx-btn vx-btn--soft">
                  <svg viewBox="0 0 24 24" class="vx-ico">
                    <path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5" />
                  </svg>
                  <span class="b b-ink" style="width: 62px" />
                </span>
                <span class="vx-details ml-auto"
                  ><span class="b b-ink" style="width: 40px" /><i
                /></span>
                <svg viewBox="0 0 24 24" class="vx-ico vx-trash">
                  <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
                </svg>
              </div>
            </div>
          </article>

          <!-- failed: washed in deep ruby -->
          <article class="vx-pane vx-job">
            <div class="vx-wash wash-d is-on" />
            <div class="vx-job__body">
              <div class="flex items-start gap-3">
                <div class="vx-thumb"><div class="vx-art art-a is-on is-quiet" /></div>
                <div class="flex min-w-0 flex-1 flex-col">
                  <div class="flex items-center gap-1.5">
                    <svg viewBox="0 0 24 24" class="vx-ico vx-ruby">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 8v4M12 16h0" />
                    </svg>
                    <span class="b b-ruby" style="width: 40px" />
                  </div>
                  <span class="b b-ink b-title mt-[7px]" style="width: 168px" />
                  <span class="b b-muted mt-[7px]" style="width: 36px" />
                </div>
              </div>
              <span class="b b-ink mt-3" style="width: 330px" />
              <span class="b b-ink mt-[7px]" style="width: 210px" />
              <div class="vx-actions">
                <span class="vx-btn vx-btn--outline">
                  <svg viewBox="0 0 24 24" class="vx-ico">
                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" />
                  </svg>
                  <span class="b b-ink" style="width: 34px" />
                </span>
                <span class="vx-details ml-auto"
                  ><span class="b b-ink" style="width: 40px" /><i
                /></span>
                <svg viewBox="0 0 24 24" class="vx-ico vx-trash">
                  <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
                </svg>
              </div>
            </div>
          </article>
        </div>
      </main>

      <!-- toast after Save file -->
      <div class="vx-toast" :class="{ 'is-on': toast }">
        <svg viewBox="0 0 24 24" class="vx-ico vx-ok">
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 12l2.5 2.5 4.5-5" />
        </svg>
        <span class="b b-ink" style="width: 150px" />
      </div>

      <MockCursor v-if="animated" ref="cursorEl" />
    </div>
  </div>
</template>

<style scoped>
.vx {
  --wall: #0b0c0e;
  --lead: #050506;
  --header: #17181c;
  --bar: #17181c;
  --pane: #202228;
  --ink: #f3f1ec;
  --muted: #a9acb4;
  --faint: #8c8f97;
  --line: rgb(243 241 236 / 0.12);
  --line-strong: rgb(243 241 236 / 0.3);
  --field: #15161a;
  --field-line: rgb(243 241 236 / 0.26);
  --amber: #e8a317;
  --amber-text: #f2c25c;
  --ruby-text: #ff9c8f;
  --ok-text: #9fdb8a;
  --dim: 20 21 25;

  display: flex;
  flex-direction: column;
  background: var(--wall);
  color: var(--ink);
}

/* skeleton words */
.b {
  display: block;
  flex: none;
  height: 7px;
  border-radius: 3px;
  background: currentColor;
}
.b-ink {
  color: rgb(243 241 236 / 0.82);
}
.b-title {
  height: 9px;
}
.b-muted {
  color: rgb(169 172 180 / 0.6);
}
.b-faint {
  color: rgb(140 143 151 / 0.6);
}
.b-form-muted {
  color: rgb(169 180 204 / 0.6);
}
.b-bar-muted {
  color: rgb(169 172 180 / 0.55);
}
.b-job-muted {
  color: var(--job-muted, var(--muted));
  opacity: 0.75;
}
.b-amber {
  color: var(--amber-text);
}
.b-ok {
  color: var(--ok-text);
}
.b-ruby {
  color: var(--ruby-text);
}

/* icons */
.vx-ico {
  width: 15px;
  height: 15px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.vx-ico--lg {
  position: relative;
  width: 24px;
  height: 24px;
  color: var(--muted);
}
.vx-ico--sm {
  width: 12px;
  height: 12px;
  color: var(--muted);
}
.vx-amber {
  color: var(--amber-text);
}
.vx-ok {
  color: var(--ok-text);
}
.vx-ruby {
  color: var(--ruby-text);
}
.vx-trash {
  color: var(--muted);
  margin-left: 14px;
}
.vx-spin {
  animation: spin 0.9s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* header */
.vx-head {
  display: flex;
  align-items: center;
  gap: 9px;
  height: 56px;
  flex: none;
  padding: 0 24px;
  background: var(--header);
}
.vx-nav {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  color: rgb(169 172 180 / 0.7);
}
.vx-nav.is-active {
  color: var(--ink);
}
.vx-nav.is-active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 10px;
  height: 2px;
  border-radius: 1px;
  background: var(--amber);
}
.vx-avatar {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #2a2c33;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.08);
}

/* leaded windows and panes */
.vx-main {
  display: grid;
  grid-template-columns: 392px minmax(0, 1fr);
  gap: 16px;
  padding: 20px 16px 0;
  min-height: 0;
}
.vx-window {
  padding: 4px;
  border-radius: 20px;
  background: var(--lead);
}
.vx-pane {
  position: relative;
  border-radius: 16px;
  background: var(--pane);
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.08),
    inset 0 0 0 1px rgb(255 255 255 / 0.04);
}

/* the form pane */
.vx-cobalt {
  display: flex;
  flex-direction: column;
  padding: 18px 20px;
  background: radial-gradient(120% 90% at 15% 0%, #222d44 0%, #1a2232 70%);
}
.vx-field {
  display: flex;
  align-items: center;
  gap: 2px;
  height: 46px;
  padding: 0 6px 0 14px;
  border-radius: 12px;
  background: var(--field);
  box-shadow: inset 0 0 0 1px var(--field-line);
}
.vx-link {
  width: 0;
  transition: width 0.3s ease-out;
}
.vx-link.is-on {
  width: 196px;
}
.vx-chip {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 11px;
  border-radius: 8px;
  background: #2c3549;
}
.vx-seg {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 3px;
  padding: 3px;
  border-radius: 12px;
  background: rgb(0 0 0 / 0.3);
}
.vx-seg > span {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 38px;
  border-radius: 9px;
  background: rgb(255 255 255 / 0.07);
  color: rgb(243 241 236 / 0.8);
  transition:
    background-color 0.15s,
    color 0.15s;
}
.vx-seg--lg > span {
  height: 42px;
}
.vx-seg > span.is-on {
  background: var(--amber);
  color: #1b1c21;
}
.vx-select {
  position: relative;
  display: flex;
  align-items: center;
  height: 40px;
  padding: 0 14px;
  border-radius: 12px;
  background: var(--field);
  box-shadow: inset 0 0 0 1px var(--field-line);
}
.vx-select::after,
.vx-more::after,
.vx-details i {
  content: '';
  width: 6px;
  height: 6px;
  margin-left: auto;
  border-right: 1.8px solid var(--muted);
  border-bottom: 1.8px solid var(--muted);
  transform: translateY(-2px) rotate(45deg);
}
.vx-more {
  display: flex;
  align-items: center;
  height: 40px;
  padding: 0 14px;
  border-radius: 12px;
  background: rgb(0 0 0 / 0.2);
}
.vx-check {
  width: 15px;
  height: 15px;
  border-radius: 4px;
  box-shadow: inset 0 0 0 1.5px var(--field-line);
}

/* buttons */
.vx-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 32px;
  padding: 0 12px;
  border-radius: 10px;
  transition:
    transform 0.1s,
    filter 0.15s;
}
.vx-btn--lg {
  height: 46px;
  border-radius: 12px;
}
.vx-btn--primary {
  background: var(--amber);
  color: #1b1c21;
}
.vx-btn--primary .b {
  color: rgb(27 28 33 / 0.85);
}
.vx-btn.is-pressed {
  transform: scale(0.97);
  filter: brightness(1.12);
}
.vx-btn--outline {
  box-shadow: inset 0 0 0 1px var(--line-strong);
}
.vx-btn--soft {
  background: rgb(255 255 255 / 0.1);
}
.vx-details {
  display: flex;
  align-items: center;
  gap: 8px;
}
.vx-details i {
  margin-left: 0;
}

/* the downloads window */
.vx-queue {
  display: flex;
  flex-direction: column;
  gap: 3px;
  align-self: start;
}
.vx-bar {
  padding: 12px 16px 0;
  border-radius: 16px;
  background: var(--bar);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.06);
}
.vx-live {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--ok-text);
}
.vx-tabs {
  display: flex;
  gap: 22px;
  margin-top: 12px;
}
.vx-tabs > span {
  position: relative;
  padding: 8px 0 12px;
  color: rgb(169 172 180 / 0.65);
}
.vx-tabs > span.is-active {
  color: var(--ink);
}
.vx-tabs > span.is-active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  border-radius: 1px;
  background: var(--amber);
}

/* a job pane: its thumbnail's colours as a wash behind the text */
.vx-job {
  overflow: hidden;
}
.vx-wash {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.6s ease;
}
.vx-wash.is-on {
  opacity: 1;
}
/* wash fields: the job's other colours, as in VortexDL's utils/glass.js */
.wash-a {
  background:
    radial-gradient(90% 140% at 100% 0%, #5b2f2b, #5b2f2b 15%, transparent 70%),
    radial-gradient(70% 120% at 0% 100%, #283f57, #283f57 15%, transparent 70%),
    radial-gradient(60% 110% at 70% 110%, #4a3b18, #4a3b18 15%, transparent 70%), #573222;
}
.wash-b {
  background:
    radial-gradient(90% 140% at 100% 0%, #423658, #423658 15%, transparent 70%),
    radial-gradient(70% 120% at 0% 100%, #27443a, #27443a 15%, transparent 70%),
    radial-gradient(60% 110% at 70% 110%, #513721, #513721 15%, transparent 70%), #1e4252;
}
.wash-c {
  background:
    radial-gradient(90% 140% at 100% 0%, #55341c, #55341c 15%, transparent 70%),
    radial-gradient(70% 120% at 0% 100%, #383b55, #383b55 15%, transparent 70%), #503146;
}
.wash-d {
  background: radial-gradient(90% 140% at 100% 0%, #5f2933, #5f2933 15%, transparent 70%), #542527;
}
/* the part of a running job still to come fades back to plain pane */
.vx-unlit {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, rgb(var(--dim) / 0) 0, rgb(var(--dim) / 0.7) 48px);
}
.vx-job__body {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 16px 16px 12px;
}
.vx-thumb {
  position: relative;
  display: grid;
  place-items: center;
  width: 136px;
  aspect-ratio: 16 / 9;
  flex: none;
  margin-top: 2px;
  overflow: hidden;
  border-radius: 10px;
  background: var(--line);
}
.vx-art {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.6s ease;
}
.vx-art.is-on {
  opacity: 1;
}
.vx-art.is-quiet {
  filter: saturate(0.2);
}
.art-a {
  background:
    radial-gradient(42% 60% at 30% 62%, #c16d45, transparent 70%),
    radial-gradient(36% 52% at 74% 40%, #007fa6, transparent 70%),
    radial-gradient(70% 40% at 50% 100%, #aea85b, transparent 75%),
    linear-gradient(160deg, #4a3a2a, #241a14);
}
.art-b {
  background:
    radial-gradient(40% 58% at 68% 45%, #1292c0, transparent 70%),
    radial-gradient(34% 50% at 26% 60%, #a39adf, transparent 70%),
    radial-gradient(60% 34% at 40% 100%, #a85a28, transparent 75%),
    linear-gradient(200deg, #1d3340, #10171d);
}
.art-c {
  background:
    radial-gradient(44% 62% at 36% 48%, #b5689d, transparent 70%),
    radial-gradient(34% 50% at 78% 70%, #da8f74, transparent 70%),
    radial-gradient(40% 40% at 80% 18%, #118659, transparent 75%),
    linear-gradient(150deg, #3a2434, #1b1218);
}
.vx-progress {
  height: 6px;
  overflow: hidden;
  border-radius: 3px;
  background: var(--line);
}
.vx-progress i {
  display: block;
  height: 100%;
  border-radius: 3px;
  background: var(--amber);
}
.vx-actions {
  display: flex;
  align-items: center;
  margin-top: 12px;
}

/* the new job slides in from 8px above while the list makes room */
.vx-slot {
  display: grid;
  grid-template-rows: 0fr;
  margin-bottom: -3px;
  transition:
    grid-template-rows 0.5s cubic-bezier(0.16, 1, 0.3, 1),
    margin-bottom 0.5s;
}
.vx-slot.is-open {
  grid-template-rows: 1fr;
  margin-bottom: 0;
}
.vx-slot > div {
  overflow: hidden;
}
.vx-slot .vx-job {
  opacity: 0;
  transform: translateY(-8px);
  transition:
    opacity 0.5s ease,
    transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.vx-slot .vx-job.is-new {
  opacity: 1;
  transform: none;
}

/* toast */
.vx-toast {
  position: absolute;
  right: 24px;
  bottom: 24px;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 46px;
  padding: 0 16px;
  border-radius: 12px;
  background: #17181c;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.06),
    0 10px 30px rgb(0 0 0 / 0.5);
  opacity: 0;
  transform: translateY(12px);
  transition:
    opacity 0.3s ease,
    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.vx-toast.is-on {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
</style>
