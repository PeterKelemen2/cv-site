<script setup>
import SectionHeading from '@/components/SectionHeading.vue'
import { skillsSection } from '@/data/site'
</script>

<template>
  <section id="skills" class="scroll-mt-24">
    <SectionHeading :title="skillsSection.title" />
    <dl class="plate">
      <div
        v-for="group in skillsSection.groups"
        :key="group.title"
        class="grid gap-x-8 gap-y-3 border-b border-plate-rule px-6 py-5 last:border-b-0 md:grid-cols-[15rem_1fr] md:px-8 md:py-6"
      >
        <dt class="stencil pt-1 text-[0.95rem] leading-tight">{{ group.title }}</dt>
        <dd class="flex flex-wrap content-start items-start gap-x-2 gap-y-2">
          <span
            v-for="item in group.items"
            :key="item"
            class="bg-board/55 px-2.5 py-1 text-[0.95rem] font-semibold"
            >{{ item }}</span
          >
        </dd>
      </div>
    </dl>
  </section>
</template>
