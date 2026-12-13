<script setup>
import { Mail } from '@/icons'
import { nav, email } from '@/data/site'
</script>

<template>
  <header class="sticky top-0 z-50 border-b-[3px] border-ink bg-board">
    <nav
      class="mx-auto flex h-16 max-w-[1344px] items-center justify-between gap-4 px-5 md:px-10"
      aria-label="Main"
    >
      <a href="#home" class="stencil plate px-2.5 py-1.5 text-[0.95rem] leading-none">{{
        nav.wordmark
      }}</a>

      <ul class="hidden items-center gap-2 md:flex">
        <li v-for="link in nav.links" :key="link.id">
          <a
            :href="`#${link.id}`"
            class="plate block px-3 py-1.5 text-[0.95rem] font-semibold no-underline hover:bg-ink hover:text-plate"
            >{{ link.label }}</a
          >
        </li>
      </ul>

      <a :href="`mailto:${email}`" class="tag py-2 pr-3.5 pl-8 text-[0.95rem]">
        <Mail class="size-4" />
        <span>{{ nav.button }}</span>
      </a>
    </nav>
  </header>
</template>
