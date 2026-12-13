<script setup>
import { computed } from 'vue'
import HeroSection from '@/components/HeroSection.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import MockViewer from '@/components/MockViewer.vue'
import { viewing } from '@/components/viewer'
import { ArrowUpRight, Tag } from '@/icons'
import { useRelease } from '@/components/releases'
import { projects, otherProjects } from '@/data/projects'
import { projectsSection, projectCardLabels } from '@/data/site'

const viewingIndex = computed(() => projects.findIndex((p) => p.slug === viewing.value))
const closeViewer = () => (viewing.value = null)

// The newest GitHub release of each smaller project, as text: the whole item is a link.
const otherReleases = otherProjects.map((item) => useRelease(item.githubUrl))
</script>

<template>
  <HeroSection />

  <div class="mx-auto flex max-w-[1120px] flex-col gap-28 px-5 pb-16 md:gap-36 md:px-10">
    <section id="projects" class="scroll-mt-24">
      <SectionHeading :title="projectsSection.title" />
      <div class="flex flex-col gap-24 md:gap-32">
        <ProjectCard
          v-for="(project, index) in projects"
          :key="project.slug"
          :project="project"
          :number="index + 1"
          :reverse="index % 2 === 1"
        />
      </div>

      <div id="smaller" class="mt-24 scroll-mt-24 md:mt-32">
        <h3 class="stencil text-[clamp(1.5rem,2.8vw,2.125rem)]">
          {{ projectsSection.otherTitle }}
        </h3>

        <!-- the hook rail the smaller projects hang from -->
        <ul class="rail mt-8 grid gap-5 border-t-[3px] border-ink pt-7 md:grid-cols-2 md:gap-7">
          <li v-for="(item, i) in otherProjects" :key="item.name" class="relative">
            <a
              :href="item.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="hang-tag plate group flex h-full flex-col gap-2.5 px-5 pt-7 pb-5 no-underline"
            >
              <span class="flex items-center justify-between gap-2">
                <span class="text-lg font-extrabold group-hover:underline">{{ item.name }}</span>
                <ArrowUpRight
                  class="size-5 shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
              <span v-if="item.downloads" class="flex items-baseline gap-2">
                <span class="stencil text-[1.75rem] normal-case">{{ item.downloads.value }}</span>
                <span class="font-bold">{{ item.downloads.label }}</span>
              </span>
              <span class="leading-snug">{{ item.text }}</span>
              <span
                class="mt-auto flex items-center justify-between gap-3 pt-1 text-[0.8rem] font-bold tracking-[0.06em] text-ink-soft"
              >
                <span class="uppercase">{{ item.tech }}</span>
                <span
                  v-if="otherReleases[i].value"
                  class="flex items-center gap-1.5 tracking-normal tabular-nums"
                >
                  <Tag class="size-3.5" />
                  <span class="sr-only">{{ projectCardLabels.release }}: </span>
                  {{ otherReleases[i].value.tag }}
                </span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>

    <SkillsSection />

    <ContactSection />
  </div>

  <MockViewer
    v-if="viewingIndex >= 0"
    :key="viewing"
    :project="projects[viewingIndex]"
    :number="viewingIndex + 1"
    @close="closeViewer"
  />
</template>

<style scoped>
/* Each tag hangs from the rail on a string through its punched hole. */
.hang-tag {
  position: relative;
}
.hang-tag::before {
  content: '';
  position: absolute;
  top: 0.7rem;
  left: 50%;
  width: 0.6rem;
  height: 0.6rem;
  margin-left: -0.3rem;
  border-radius: 9999px;
  background-color: var(--color-board);
  box-shadow: inset 0 0 0 2px var(--color-ink);
}
@media (min-width: 48rem) {
  .hang-tag::after {
    content: '';
    position: absolute;
    bottom: calc(100% - 0.95rem);
    left: 50%;
    width: 2px;
    height: calc(1.75rem + 0.95rem);
    margin-left: -1px;
    background-color: var(--color-ink);
  }
}
</style>
