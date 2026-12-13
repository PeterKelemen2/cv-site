<script setup>
import { ref, computed } from 'vue'
import ProjectMock from '@/components/ProjectMock.vue'
import { Calendar, GithubMark, Tag } from '@/icons'
import { useRelease } from '@/components/releases'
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
  // Its place on the board, from 1.
  number: { type: Number, required: true },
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

// Logos drawn as white marks on a coloured square.
const squareIcons = new Set(['.NET', 'ASP.NET', 'WPF'])

// The newest GitHub release, shown beside the tagline once GitHub answers.
const release = useRelease(props.project.githubUrl)

const numberLabel = computed(() => String(props.number).padStart(2, '0'))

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

const currentTech = computed(
  () => props.project.technologies.find((t) => t.name === selectedTech.value) ?? null,
)

const panelId = computed(() => `${props.project.slug}-tech`)
</script>

<template>
  <article :id="project.slug" class="scroll-mt-24">
    <header
      class="mb-9 flex flex-wrap items-end justify-between gap-x-6 gap-y-6 border-b-[3px] border-ink pb-4 sm:gap-y-4"
    >
      <!-- on a phone the number sits beside the name, centred on it, and the tagline runs under
           both from the same left edge; from sm up the number spans the name and the tagline -->
      <div
        class="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2.5 sm:gap-y-1.5 md:gap-x-5"
      >
        <span
          class="stencil text-[clamp(2.25rem,4vw,2.875rem)] text-ink-soft max-sm:leading-none sm:row-span-2 sm:self-end"
          aria-hidden="true"
          >{{ numberLabel }}</span
        >
        <h3 class="stencil text-[clamp(1.5rem,2.8vw,2.125rem)] sm:self-end">{{ project.name }}</h3>
        <div
          class="col-span-2 flex flex-wrap items-center gap-2 sm:col-span-1 sm:col-start-2 sm:pb-0.5"
        >
          <p class="plate px-2.5 py-1 text-[1.05rem] font-semibold text-balance">
            {{ project.tagline }}
          </p>
          <a
            v-if="release"
            :href="release.url"
            target="_blank"
            rel="noopener noreferrer"
            class="plate-button gap-1.5 px-2.5 py-1 text-[0.95rem] tabular-nums"
          >
            <Tag class="size-4" />
            <span class="sr-only">{{ labels.release }}: </span>
            <span>{{ release.tag }}</span>
          </a>
        </div>
      </div>
      <!-- on a phone the stat stays left and GitHub goes to the right edge -->
      <div
        class="flex w-full flex-wrap items-end justify-between gap-x-5 gap-y-4 sm:w-auto sm:justify-start"
      >
        <!-- the stat mirrors the name and tagline: a stencil figure over a label plate -->
        <p class="flex flex-col items-start gap-1.5 pb-0.5 sm:items-end">
          <span class="stencil text-[clamp(1.5rem,2.8vw,2.125rem)] normal-case">{{
            project.stat.value
          }}</span>
          <span class="plate px-2.5 py-1 text-[0.95rem] font-semibold">{{
            project.stat.label
          }}</span>
        </p>
        <a
          :href="project.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="plate-button px-3.5 py-2 text-[0.95rem]"
        >
          <GithubMark class="size-4" />
          <span>{{ labels.github }}</span>
          <span class="sr-only">: {{ project.name }}</span>
        </a>
      </div>
    </header>

    <!-- the description, across the full width: what the project is comes first -->
    <div class="plate mb-8 p-6 md:px-8">
      <p class="leading-relaxed md:text-[1.0625rem] lg:text-base">{{ project.description }}</p>
      <!-- when it started, under a rule, like the location line under the hero intro -->
      <p
        class="mt-4 flex items-center gap-2 border-t border-plate-rule pt-3 text-[0.95rem] font-semibold text-ink-soft"
      >
        <Calendar class="size-4" />
        <span>{{ project.started }}</span>
      </p>
    </div>

    <!-- visual (2/3) and key points (1/3); the sides swap on alternate cards -->
    <div class="grid gap-x-8 gap-y-10 md:grid-cols-3">
      <div class="md:col-span-2" :class="{ 'md:order-2': reverse }">
        <div class="outline-slot h-full">
          <div class="relative aspect-4/3 sm:aspect-16/10 md:aspect-auto md:h-full md:min-h-80">
            <ProjectMock
              class="absolute inset-0 md:static"
              :variant="project.slug"
              :name="project.name"
              enlarge
            />
          </div>
        </div>
      </div>

      <div class="plate flex flex-col gap-6 p-6">
        <div class="flex flex-col gap-3">
          <h4 class="text-[0.8rem] font-extrabold tracking-[0.06em] uppercase">
            {{ labels.highlights }}
          </h4>
          <ul class="flex flex-col gap-2.5 text-[0.9375rem] leading-snug">
            <li v-for="feature in project.features" :key="feature" class="flex items-start gap-2.5">
              <span class="mt-[0.45em] size-1.5 shrink-0 bg-ink" aria-hidden="true" />
              <span>{{ feature }}</span>
            </li>
          </ul>
        </div>

        <div class="mt-auto flex flex-col gap-3 border-t border-plate-rule pt-5">
          <div class="flex flex-wrap items-baseline justify-between gap-x-3">
            <h4 class="text-[0.8rem] font-extrabold tracking-[0.06em] uppercase">
              {{ labels.tech }}
            </h4>
            <span class="text-[0.8rem] text-ink-soft">{{ labels.techHint }}</span>
          </div>
          <!-- room for two rows of chips, so every card has the same height -->
          <div class="flex flex-wrap content-start gap-2 md:min-h-[4.5rem]">
            <button
              v-for="tech in project.technologies"
              :key="tech.name"
              type="button"
              :aria-pressed="selectedTech === tech.name"
              :aria-controls="panelId"
              class="chip flex items-center gap-2 px-2.5 py-1.5 text-[0.9375rem] font-semibold"
              @click="selectTech(tech.name)"
            >
              <span class="chip-icon grid size-5 place-items-center rounded-[3px] bg-plate">
                <img
                  v-if="techIcons[tech.name]"
                  :src="techIcons[tech.name]"
                  alt=""
                  class="tech-icon size-4 object-contain"
                  :class="{ 'on-square': squareIcons.has(tech.name) }"
                />
              </span>
              <span>{{ tech.name }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <div :id="panelId" aria-live="polite">
      <Transition name="panel">
        <div v-if="currentTech" class="plate mt-6 overflow-hidden">
          <Transition :name="'slide-' + slideDirection" mode="out-in">
            <div :key="selectedTech" class="flex flex-col gap-2 p-6 md:flex-row md:gap-8">
              <div class="flex shrink-0 items-center gap-2.5 md:w-48 md:flex-col md:items-start">
                <img
                  v-if="techIcons[currentTech.name]"
                  :src="techIcons[currentTech.name]"
                  alt=""
                  class="tech-icon size-6 object-contain"
                  :class="{ 'on-square': squareIcons.has(currentTech.name) }"
                />
                <h5 class="stencil text-xl">{{ currentTech.name }}</h5>
                <span class="text-[0.8rem] font-bold tracking-[0.06em] text-ink-soft uppercase">{{
                  labels.techRole
                }}</span>
              </div>
              <p class="max-w-[68ch] leading-relaxed">{{ currentTech.techDescription }}</p>
            </div>
          </Transition>
        </div>
      </Transition>
    </div>
  </article>
</template>

<style scoped>
.chip {
  background-color: var(--color-plate);
  box-shadow: inset 0 0 0 2px var(--color-ink);
  transition:
    background-color 160ms var(--ease-out-expo),
    color 160ms var(--ease-out-expo);
}
/* Tech logos in ink, so the plates stay black on white. A logo drawn as white marks on a
   coloured square (.NET) keeps its white marks: grey it and push the square to black. */
.tech-icon {
  filter: brightness(0) saturate(100%) invert(11%) sepia(17%) saturate(1200%) hue-rotate(95deg);
}
.tech-icon.on-square {
  filter: grayscale(1) contrast(4);
}
.chip:hover {
  background-color: var(--color-board);
}
.chip[aria-pressed='true'] {
  background-color: var(--color-ink);
  color: var(--color-plate);
}

/* Panel appear / disappear with height animation */
.panel-enter-active,
.panel-leave-active {
  transition:
    max-height 0.3s var(--ease-out-expo),
    opacity 0.3s var(--ease-out-expo);
}
.panel-enter-from,
.panel-leave-to {
  max-height: 0;
  opacity: 0;
}
.panel-enter-to,
.panel-leave-from {
  max-height: 24rem;
  opacity: 1;
}

.slide-right-enter-active,
.slide-right-leave-active,
.slide-left-enter-active,
.slide-left-leave-active {
  transition:
    transform 0.22s var(--ease-out-expo),
    opacity 0.22s var(--ease-out-expo);
}
.slide-right-enter-from,
.slide-left-leave-to {
  transform: translateX(28px);
  opacity: 0;
}
.slide-right-leave-to,
.slide-left-enter-from {
  transform: translateX(-28px);
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .panel-enter-active,
  .panel-leave-active,
  .slide-right-enter-active,
  .slide-right-leave-active,
  .slide-left-enter-active,
  .slide-left-leave-active {
    transition: none;
  }
}
</style>
