<script setup>
import GradientBorderCard from '@/components/GradientBorderCard.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { skillsSection } from '@/data/site'

const { revealEl, revealed } = useScrollReveal()

const groups = skillsSection.groups
</script>

<template>
  <section id="skills" ref="revealEl" class="reveal" :class="{ 'reveal-in': revealed }">
    <SectionHeading :kicker="skillsSection.kicker" :title="skillsSection.title" />
    <div class="grid gap-4 sm:grid-cols-2">
      <GradientBorderCard
        v-for="group in groups"
        :key="group.title"
        :border-width="2"
        :colors="group.colors"
        class="w-full"
      >
        <div class="h-full p-5 flex flex-col gap-3">
          <h3 class="mono-kicker text-xs text-gray-400">{{ group.title }}</h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="item in group.items"
              :key="item"
              class="rounded-md border border-gray-700/70 bg-gray-800/50 px-2.5 py-1 text-sm text-gray-200"
            >
              {{ item }}
            </span>
          </div>
        </div>
      </GradientBorderCard>
    </div>
  </section>
</template>
