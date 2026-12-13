<script setup>
// The motion visual on a project card: a window frame around a replica of the project's UI.
// Each replica lives in its own file under mocks/ and is picked by the project's slug.
// With `poster` set, the replica shows that moment of its loop as a still, and plays only
// while `playing` is true (the thumbnails on the hero board).
import { provide, toRef } from 'vue'
import ReframeMock from '@/components/mocks/ReframeMock.vue'
import VortexdlMock from '@/components/mocks/VortexdlMock.vue'
import BmmMock from '@/components/mocks/BmmMock.vue'
import DotnetobdMock from '@/components/mocks/DotnetobdMock.vue'
import { MOCK_POSTER } from '@/components/mocks/useMockStage'

const mocks = {
  reframe: ReframeMock,
  vortexdl: VortexdlMock,
  bmm: BmmMock,
  dotnetobd: DotnetobdMock,
}

const props = defineProps({
  variant: { type: String, required: true },
  poster: { type: Number, default: null },
  playing: { type: Boolean, default: false },
  // The small frame of a hero thumbnail: thinner title bar.
  compact: { type: Boolean, default: false },
})

if (props.poster !== null) {
  provide(MOCK_POSTER, { at: props.poster, playing: toRef(props, 'playing') })
}
</script>

<template>
  <div class="flex h-full flex-col overflow-hidden rounded-[3px] bg-[#0e1013]" aria-hidden="true">
    <!-- window chrome -->
    <div
      class="flex shrink-0 items-center gap-1.5 bg-[#1a1d22] px-2.5"
      :class="compact ? 'h-3.5' : 'h-6'"
    >
      <span class="rounded-full bg-[#3a3f47]" :class="compact ? 'size-1' : 'size-2'" />
      <span class="rounded-full bg-[#3a3f47]" :class="compact ? 'size-1' : 'size-2'" />
      <span class="rounded-full bg-[#3a3f47]" :class="compact ? 'size-1' : 'size-2'" />
    </div>

    <div class="relative min-h-0 flex-1">
      <component :is="mocks[variant]" v-if="mocks[variant]" />
    </div>
  </div>
</template>
