<script setup>
// The large preview: a thumbnail from the hero board, opened in a modal dialog at nearly
// the size of the window. The replica plays from the start and has its own play/pause
// button. Esc, the close button and a click outside the board close it.
//
// On a phone the preview fills the screen and the header becomes a column beside the
// screen, so the mockup gets the long side. Held upright, the whole board turns a quarter
// clockwise: the visitor turns the phone to watch it. Turned already, it only fills the screen.
import { ref, provide, onMounted, onBeforeUnmount } from 'vue'
import ProjectMock from '@/components/ProjectMock.vue'
import { MOCK_ROTATED } from '@/components/mocks/useMockStage'
import { ArrowDown, X } from '@/icons'
import { viewerLabels as labels } from '@/data/site'

const props = defineProps({
  project: { type: Object, required: true },
  // Its place on the board, from 1.
  number: { type: Number, required: true },
})

const emit = defineEmits(['close'])

const dialogEl = ref(null)

// A phone held upright: the board turns. A short landscape screen: the header goes beside it.
const portraitPhone = window.matchMedia('(orientation: portrait) and (max-width: 47.999rem)')
const shortLandscape = window.matchMedia('(orientation: landscape) and (max-height: 37.5rem)')
const rotated = ref(portraitPhone.matches)
const sideways = ref(portraitPhone.matches || shortLandscape.matches)
function onMediaChange() {
  rotated.value = portraitPhone.matches
  sideways.value = portraitPhone.matches || shortLandscape.matches
}
provide(MOCK_ROTATED, rotated)

onMounted(() => {
  portraitPhone.addEventListener('change', onMediaChange)
  shortLandscape.addEventListener('change', onMediaChange)
  dialogEl.value.showModal()
})
onBeforeUnmount(() => {
  portraitPhone.removeEventListener('change', onMediaChange)
  shortLandscape.removeEventListener('change', onMediaChange)
})

function close() {
  dialogEl.value?.close()
}

// A click that lands on the dialog itself and not on its content is a click on the backdrop.
function onClick(event) {
  if (event.target === dialogEl.value) close()
}

const numberLabel = String(props.number).padStart(2, '0')
const titleId = `${props.project.slug}-viewer-title`
</script>

<template>
  <dialog
    ref="dialogEl"
    class="viewer"
    :class="{ 'viewer-full': sideways }"
    :aria-labelledby="titleId"
    @click="onClick"
    @close="emit('close')"
  >
    <div
      class="viewer-board flex"
      :class="[
        sideways ? 'flex-row gap-4 p-3 pt-6' : 'h-full flex-col gap-7 p-4 md:p-6',
        rotated ? 'viewer-board-rotated' : sideways && 'h-full',
      ]"
    >
      <header
        :class="
          sideways
            ? 'flex w-52 shrink-0 flex-col items-start justify-between gap-4'
            : 'flex flex-wrap items-end justify-between gap-x-6 gap-y-3'
        "
      >
        <div
          :class="sideways ? 'flex flex-col items-start gap-1' : 'flex items-end gap-3 md:gap-4'"
        >
          <span class="stencil text-3xl text-ink-soft md:text-4xl" aria-hidden="true">{{
            numberLabel
          }}</span>
          <div class="flex flex-col gap-1.5">
            <h2 :id="titleId" class="stencil text-xl md:text-2xl">{{ project.name }}</h2>
            <p class="plate self-start px-2 py-0.5 text-[0.95rem] font-semibold text-balance">
              {{ project.tagline }}
            </p>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <a
            :href="`#${project.slug}`"
            class="plate-button px-3.5 py-2 text-[0.95rem] no-underline"
            @click="close"
          >
            <span>{{ labels.project }}</span>
            <ArrowDown class="size-4" />
          </a>
          <button
            type="button"
            class="plate-button p-2"
            :aria-label="labels.close"
            :title="labels.close"
            autofocus
            @click="close"
          >
            <X class="size-5" />
          </button>
        </div>
      </header>

      <!-- the screen keeps the 3:2 shape of the card mockups and grows to fill the space beside
           or under the header -->
      <div class="viewer-space min-h-0 min-w-0 flex-1">
        <div class="viewer-slot outline-slot">
          <div class="aspect-3/2">
            <ProjectMock :variant="project.slug" :name="project.name" />
          </div>
        </div>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.viewer {
  width: min(100vw - 2rem, 1600px);
  height: calc(100dvh - 2rem);
  max-width: none;
  max-height: none;
  margin: auto;
  padding: 0;
  border: 3px solid var(--color-ink);
  border-radius: 7px;
  color: var(--color-ink);
  box-shadow: var(--shadow-lifted);
  overflow: hidden;
}
/* on a phone the preview takes the whole screen */
.viewer.viewer-full {
  width: 100vw;
  height: 100dvh;
  border: 0;
  border-radius: 0;
}
.viewer::backdrop {
  background-color: rgb(20 38 29 / 0.72);
}

/* the same pegboard as the page */
.viewer-board {
  background-color: var(--color-board);
  background-image: radial-gradient(
    circle at 50% 50%,
    rgb(20 38 29 / 0.17) 0 2.25px,
    transparent 2.75px
  );
  background-size: 24px 24px;
  background-position: 12px 12px;
}

.viewer-space {
  container-type: size;
  display: grid;
  place-items: center;
}
/* Held upright, the board is laid out as wide as the screen is tall and turned a quarter
   clockwise about its top left corner, then moved right by its own height into the screen. */
.viewer-board-rotated {
  position: absolute;
  top: 0;
  left: 0;
  width: 100dvh;
  height: 100vw;
  transform-origin: 0 0;
  transform: translateX(100vw) rotate(90deg);
}

/* As wide as the space allows, unless the height runs out first. The slot adds 24 px of
   border and padding on each axis around the 3:2 screen. */
.viewer-slot {
  width: min(100cqw, (100cqh - 24px) * 1.5 + 24px);
}
</style>

<style>
/* The page behind an open dialog does not scroll. */
html:has(dialog.viewer[open]) {
  overflow: hidden;
}
</style>
