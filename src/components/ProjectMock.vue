<script setup>
// The motion visual on a project card: a window frame around a replica of the project's UI.
// Each replica lives in its own file under mocks/ and is picked by the project's slug.
import ReframeMock from '@/components/mocks/ReframeMock.vue'
import VortexdlMock from '@/components/mocks/VortexdlMock.vue'
import BmmMock from '@/components/mocks/BmmMock.vue'
import DotnetobdMock from '@/components/mocks/DotnetobdMock.vue'

const mocks = {
  reframe: ReframeMock,
  vortexdl: VortexdlMock,
  bmm: BmmMock,
  dotnetobd: DotnetobdMock,
}

defineProps({
  variant: { type: String, required: true },
})
</script>

<template>
  <div
    class="flex h-full flex-col overflow-hidden rounded-lg border border-gray-700/60 bg-gray-950/70 shadow-2xl shadow-black/40"
    aria-hidden="true"
  >
    <!-- window chrome -->
    <div class="flex items-center gap-1.5 border-b border-gray-800 bg-gray-900/80 px-3 py-2">
      <span class="size-2 rounded-full bg-gray-700" />
      <span class="size-2 rounded-full bg-gray-700" />
      <span class="size-2 rounded-full bg-gray-700" />
      <span class="mx-auto block h-1.5 w-24 rounded-[3px] bg-gray-600/55" />
    </div>

    <div class="relative min-h-0 flex-1">
      <component :is="mocks[variant]" v-if="mocks[variant]" />
    </div>
  </div>
</template>
