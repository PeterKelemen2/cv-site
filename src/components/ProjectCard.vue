<script setup>
import { ref, computed } from 'vue'
import GradientBorderCard from '@/components/GradientBorderCard.vue'
import StatBadge from '@/components/StatBadge.vue'
import ProjectMock from '@/components/ProjectMock.vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import pythonIcon from '@/assets/tech/python.svg'
import vueIcon from '@/assets/tech/vue.svg'
import dockerIcon from '@/assets/tech/docker.svg'
import dotnetIcon from '@/assets/tech/dotnet.svg'
import javaIcon from '@/assets/tech/java.svg'
import minecraftIcon from '@/assets/tech/minecraft.svg'
import papermcIcon from '@/assets/tech/papermc.svg'
import goIcon from '@/assets/tech/go.svg'
import tauriIcon from '@/assets/tech/tauri.svg'
import { projectCardLabels as labels } from '@/data/site'

const props = defineProps({
  project: { type: Object, required: true },
  // Puts the visual on the right and the key points on the left.
  reverse: { type: Boolean, default: false },
})

const techIcons = {
  Python: pythonIcon,
  Vue: vueIcon,
  Docker: dockerIcon,
  '.NET': dotnetIcon,
  'ASP.NET': dotnetIcon,
  WPF: dotnetIcon,
  Java: javaIcon,
  Minecraft: minecraftIcon,
  PaperMC: papermcIcon,
  Go: goIcon,
  Tauri: tauriIcon,
}

const { revealEl, revealed } = useScrollReveal()

const slug = computed(() => `~/projects/${props.project.slug ?? props.project.name.toLowerCase()}`)

const selectedTech = ref(null)
const slideDirection = ref('right')

function selectTech(techName) {
  if (selectedTech.value === techName) {
    selectedTech.value = null
    return
  }
  const oldIdx = props.project.technologies.findIndex((t) => t.name === selectedTech.value)
  const newIdx = props.project.technologies.findIndex((t) => t.name === techName)
  slideDirection.value = newIdx > oldIdx ? 'right' : 'left'
  selectedTech.value = techName
}

function gradient(colors, direction = 'to right') {
  return `linear-gradient(${direction}, ${colors[0]}, ${colors[colors.length - 1]})`
}

function gradientText(colors) {
  return {
    background: gradient(colors),
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  }
}

function getSelectedTech() {
  return props.project.technologies.find((t) => t.name === selectedTech.value) ?? null
}
</script>

<template>
  <div ref="revealEl" class="reveal" :class="{ 'reveal-in': revealed }">
    <GradientBorderCard :border-width="2" :colors="project.cardColors" class="w-full">
      <div class="relative h-full p-6 flex flex-col gap-6 overflow-hidden">
        <!-- decorative corner glow, on the text side -->
        <div
          class="pointer-events-none absolute -top-16 size-48 rounded-full blur-3xl opacity-20"
          :class="reverse ? '-left-16' : '-right-16'"
          :style="{
            background: `radial-gradient(circle, ${project.cardColors[0]}, transparent 70%)`,
          }"
        />

        <div class="relative flex items-start justify-between gap-4">
          <div class="flex flex-col gap-1.5">
            <span class="mono-kicker text-[0.625rem] text-gray-500">{{ slug }}</span>
            <h3 class="text-3xl font-bold leading-tight">
              <span class="project-title" :style="gradientText(project.cardColors)">{{
                project.name
              }}</span>
            </h3>
            <p class="text-sm text-gray-400">{{ project.tagline }}</p>
          </div>
          <a
            :href="project.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="group flex items-center shrink-0 rounded-md border border-gray-700 px-3 py-1.5 text-sm text-gray-200 transition-colors hover:border-gray-500 hover:bg-gray-800"
            ><img
              src="https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg"
              alt="GitHub"
              class="w-4 h-4 mr-2"
              style="filter: invert(1) brightness(2)"
            />
            <span>{{ labels.github }}</span>
            <span class="ml-1 transition-transform group-hover:translate-x-0.5">→</span></a
          >
        </div>

        <!-- visual (2/3) and key points (1/3); the sides swap on alternate cards -->
        <div class="relative grid gap-6 md:grid-cols-3">
          <div
            class="relative aspect-4/3 sm:aspect-16/10 md:col-span-2 md:aspect-auto md:min-h-80"
            :class="{ 'md:order-2': reverse }"
          >
            <ProjectMock
              class="absolute inset-0"
              :variant="project.slug"
              :colors="project.cardColors"
            />
          </div>

          <div class="flex flex-col gap-5">
            <div class="flex flex-col gap-2">
              <span class="mono-kicker text-[0.625rem] text-gray-500">{{ labels.highlights }}</span>
              <ul class="flex flex-col gap-2 text-sm text-gray-300">
                <li
                  v-for="feature in project.features"
                  :key="feature"
                  class="flex items-start gap-2"
                >
                  <span
                    class="mt-0.5 font-mono text-xs bg-clip-text text-transparent"
                    :style="{ backgroundImage: gradient(project.cardColors) }"
                    >▹</span
                  >
                  <span>{{ feature }}</span>
                </li>
              </ul>
            </div>

            <div class="mt-auto flex flex-col gap-2">
              <span class="mono-kicker text-[0.625rem] text-gray-500">{{ labels.tech }}</span>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="tech in project.technologies"
                  :key="tech.name"
                  type="button"
                  :aria-pressed="selectedTech === tech.name"
                  class="tech-chip relative flex items-center gap-2 overflow-hidden rounded-md border px-2.5 py-1.5 text-sm transition-all duration-200"
                  :class="
                    selectedTech === tech.name
                      ? 'border-transparent bg-gray-800 text-gray-100'
                      : 'border-gray-700 text-gray-300 hover:border-gray-500 hover:text-gray-100'
                  "
                  :style="
                    selectedTech === tech.name
                      ? {
                          boxShadow: `inset 0 0 0 1px ${tech.colors[0]}, 0 0 12px ${tech.colors[0]}40`,
                        }
                      : {}
                  "
                  @click="selectTech(tech.name)"
                >
                  <img
                    v-if="techIcons[tech.name]"
                    :src="techIcons[tech.name]"
                    alt=""
                    aria-hidden="true"
                    class="size-4 object-contain"
                  />
                  <span>{{ tech.name }}</span>
                  <span
                    class="absolute inset-x-0 bottom-0 h-0.5 transition-opacity duration-200"
                    :class="selectedTech === tech.name ? 'opacity-100' : 'opacity-0'"
                    :style="{ background: gradient(tech.colors) }"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        <Transition name="panel">
          <div v-if="getSelectedTech()" class="relative">
            <div class="rounded-md border border-gray-800 bg-gray-950/40 p-4 overflow-hidden">
              <Transition :name="'slide-' + slideDirection" mode="out-in">
                <div :key="selectedTech" class="flex gap-3">
                  <span
                    class="mt-1 w-1 shrink-0 self-stretch rounded-full"
                    :style="{ background: gradient(getSelectedTech().colors, 'to bottom') }"
                  />
                  <div class="flex flex-col gap-1.5">
                    <div class="flex items-center gap-2">
                      <img
                        v-if="techIcons[getSelectedTech().name]"
                        :src="techIcons[getSelectedTech().name]"
                        alt=""
                        aria-hidden="true"
                        class="size-4 object-contain"
                      />
                      <h4
                        class="mono-kicker text-sm font-semibold"
                        :style="gradientText(getSelectedTech().colors)"
                      >
                        {{ getSelectedTech().name }}
                      </h4>
                      <span class="font-mono text-[0.625rem] text-gray-600">{{
                        labels.techRole
                      }}</span>
                    </div>
                    <p class="text-sm text-gray-300 leading-relaxed">
                      {{ getSelectedTech().techDescription }}
                    </p>
                  </div>
                </div>
              </Transition>
            </div>
          </div>
        </Transition>

        <!-- the rest of the description, under both columns -->
        <div class="relative flex flex-col gap-4 border-t border-gray-800 pt-5">
          <p class="text-gray-300 leading-relaxed">{{ project.description }}</p>

          <!-- architecture as a terminal command line -->
          <div
            class="flex items-center gap-2 rounded-md border border-gray-800 bg-gray-950/60 px-3 py-2 font-mono text-xs"
          >
            <span class="text-emerald-500 select-none">$</span>
            <span class="text-gray-400">{{ project.architecture }}</span>
          </div>

          <div v-if="project.stats" class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <StatBadge
              v-for="stat in project.stats"
              :key="stat.label"
              :label="stat.label"
              :value="stat.value"
            />
          </div>
        </div>
      </div>
    </GradientBorderCard>
  </div>
</template>

<style scoped>
.project-title {
  filter: brightness(1.5) saturate(1.2) drop-shadow(0 0 0px currentColor);
}
/* Panel appear / disappear with height animation */
.panel-enter-active,
.panel-leave-active {
  transition:
    max-height 0.3s ease,
    opacity 0.3s ease;
  overflow: hidden;
}
.panel-enter-from,
.panel-leave-to {
  max-height: 0;
  opacity: 0;
}
.panel-enter-to,
.panel-leave-from {
  max-height: 20rem;
  opacity: 1;
}

/* Slide right — new chip is to the right of the previous one */
.slide-right-enter-active,
.slide-right-leave-active {
  transition:
    transform 0.22s ease,
    opacity 0.22s ease;
}
.slide-right-enter-from {
  transform: translateX(32px);
  opacity: 0;
}
.slide-right-leave-to {
  transform: translateX(-32px);
  opacity: 0;
}

/* Slide left — new chip is to the left of the previous one */
.slide-left-enter-active,
.slide-left-leave-active {
  transition:
    transform 0.22s ease,
    opacity 0.22s ease;
}
.slide-left-enter-from {
  transform: translateX(-32px);
  opacity: 0;
}
.slide-left-leave-to {
  transform: translateX(32px);
  opacity: 0;
}
</style>
