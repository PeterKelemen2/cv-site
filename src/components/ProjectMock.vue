<script setup>
// The motion visual on a project card: a window frame around a replica of the project's UI.
// Each replica lives in its own file under mocks/ and is picked by the project's slug.
// With `poster` set, the replica shows that moment of its loop as a still, and plays only
// while `playing` is true (the thumbnails on the hero board). Without it, the replica plays
// while it is on screen, and a button in the title bar pauses and plays it. With `enlarge`,
// a button over the screen (under the title bar) opens the project in the large preview.
import { provide, ref, toRef } from 'vue'
import ReframeMock from '@/components/mocks/ReframeMock.vue'
import VortexdlMock from '@/components/mocks/VortexdlMock.vue'
import BmmMock from '@/components/mocks/BmmMock.vue'
import DotnetobdMock from '@/components/mocks/DotnetobdMock.vue'
import { MOCK_POSTER, MOCK_PAUSED } from '@/components/mocks/useMockStage'
import { viewing } from '@/components/viewer'
import { Maximize, Pause, Play } from '@/icons'
import { mockLabels as labels, viewerLabels } from '@/data/site'

const mocks = {
  reframe: ReframeMock,
  vortexdl: VortexdlMock,
  bmm: BmmMock,
  dotnetobd: DotnetobdMock,
}

const props = defineProps({
  variant: { type: String, required: true },
  // The project's name, for the label of the play/pause button.
  name: { type: String, default: '' },
  poster: { type: Number, default: null },
  playing: { type: Boolean, default: false },
  // The small frame of a hero thumbnail: thinner title bar.
  compact: { type: Boolean, default: false },
  // A click on the screen opens the large preview.
  enlarge: { type: Boolean, default: false },
})

const controls = props.poster === null
// Under reduced motion the replica starts paused, on its still frame.
const paused = ref(controls && window.matchMedia('(prefers-reduced-motion: reduce)').matches)

const openViewer = () => (viewing.value = props.variant)

if (controls) provide(MOCK_PAUSED, paused)
else provide(MOCK_POSTER, { at: props.poster, playing: toRef(props, 'playing') })
</script>

<template>
  <div class="flex h-full flex-col overflow-hidden rounded-[3px] bg-[#0e1013]">
    <!-- window chrome -->
    <div
      class="flex shrink-0 items-center gap-1.5 bg-[#1a1d22] pl-2.5"
      :class="compact ? 'h-3.5 pr-2.5' : 'h-6'"
    >
      <span
        v-for="dot in 3"
        :key="dot"
        class="rounded-full bg-[#3a3f47]"
        :class="compact ? 'size-1' : 'size-2'"
        aria-hidden="true"
      />
      <button
        v-if="controls"
        type="button"
        class="mock-toggle ml-auto grid h-full w-8 place-items-center"
        :aria-label="`${paused ? labels.play : labels.pause}${name ? `: ${name}` : ''}`"
        :title="paused ? labels.play : labels.pause"
        @click="paused = !paused"
      >
        <Play v-if="paused" class="size-3" fill="currentColor" />
        <Pause v-else class="size-3" fill="currentColor" />
      </button>
    </div>

    <div class="relative min-h-0 flex-1">
      <div class="h-full" aria-hidden="true">
        <component :is="mocks[variant]" v-if="mocks[variant]" />
      </div>
      <button
        v-if="enlarge"
        type="button"
        class="mock-enlarge absolute inset-0 cursor-zoom-in"
        :aria-label="`${viewerLabels.open}${name ? `: ${name}` : ''}`"
        aria-haspopup="dialog"
        @click="openViewer"
      >
        <span
          class="mock-enlarge-badge plate absolute grid place-items-center"
          :class="compact ? 'right-2 bottom-2 size-8' : 'right-3 bottom-3 size-10'"
        >
          <Maximize :class="compact ? 'size-4' : 'size-5'" />
        </span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.mock-toggle {
  color: #8b919a;
  transition: color 160ms var(--ease-out-expo);
}
.mock-toggle:hover {
  color: #e6e8eb;
}
/* The page's ink outline would vanish on the dark title bar. */
.mock-toggle:focus-visible {
  color: #e6e8eb;
  outline: 2px solid #e6e8eb;
  outline-offset: -4px;
}

/* The enlarge badge shows on hover and focus, and always where there is no hover. The
   frame clips its content, so the focus ring sits inside the screen. */
.mock-enlarge:focus-visible {
  outline: 3px solid #e6e8eb;
  outline-offset: -3px;
}
.mock-enlarge-badge {
  opacity: 0;
  transition: opacity 160ms var(--ease-out-expo);
}
.mock-enlarge:hover .mock-enlarge-badge,
.mock-enlarge:focus-visible .mock-enlarge-badge {
  opacity: 1;
}
@media (hover: none) {
  .mock-enlarge-badge {
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .mock-enlarge-badge {
    transition: none;
  }
}
</style>
