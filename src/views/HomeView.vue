<script setup>
import AmbientBackground from '@/components/AmbientBackground.vue'
import HeroSection from '@/components/HeroSection.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import { projects, otherProjects } from '@/data/projects'
import { projectsSection } from '@/data/site'
</script>

<template>
  <div class="relative bg-gray-900 min-h-full">
    <AmbientBackground />
    <div
      class="relative z-10 mx-auto w-full max-w-5xl px-4 md:px-8 py-12 md:py-20 flex flex-col gap-24"
    >
      <HeroSection />

      <section id="projects">
        <SectionHeading :kicker="projectsSection.kicker" :title="projectsSection.title" />
        <div class="flex flex-col gap-16">
          <ProjectCard
            v-for="(project, index) in projects"
            :key="project.name"
            :project="project"
            :reverse="index % 2 === 1"
          />
        </div>

        <div class="mt-16 flex flex-col gap-4">
          <div class="flex flex-col gap-1">
            <h3 class="text-xl font-semibold text-gray-100">{{ projectsSection.otherTitle }}</h3>
            <p class="text-sm text-gray-400">{{ projectsSection.otherIntro }}</p>
          </div>
          <div class="grid gap-3 sm:grid-cols-3">
            <a
              v-for="item in otherProjects"
              :key="item.name"
              :href="item.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="group flex flex-col gap-2 rounded-lg border border-gray-700/70 bg-gray-900/60 p-4 backdrop-blur-sm transition-colors hover:border-gray-500 hover:bg-gray-800/60"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="font-semibold text-gray-100">{{ item.name }}</span>
                <span
                  class="text-gray-500 transition-transform group-hover:translate-x-0.5 group-hover:text-gray-300"
                  >→</span
                >
              </div>
              <p class="text-sm text-gray-400">{{ item.text }}</p>
              <span class="mt-auto font-mono text-[0.625rem] text-gray-500">{{ item.tech }}</span>
            </a>
          </div>
        </div>
      </section>

      <SkillsSection />

      <ContactSection />
    </div>
  </div>
</template>
