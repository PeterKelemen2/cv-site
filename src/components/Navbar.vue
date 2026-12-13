<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Mail } from '@/icons'
import { nav, email, languageSwitch } from '@/data/site'
import { locale, localePaths } from '@/i18n'

// The other language opens at the section the visitor is on (#projects and so on).
function keepSection(event) {
  const link = event.currentTarget
  link.href = link.getAttribute('href').split('#')[0] + location.hash
}

// The bar slides away once the visitor scrolls down and comes back as soon as they scroll up,
// and always near the top of the page. Small moves (under SLACK px) change nothing, so a
// shaky touch scroll does not make it flicker.
const NEAR_TOP = 64
const SLACK = 6
const hidden = ref(false)
let lastY = 0
let frame = 0

function update() {
  frame = 0
  const y = window.scrollY
  if (y < NEAR_TOP) hidden.value = false
  else if (y > lastY + SLACK) hidden.value = true
  else if (y < lastY - SLACK) hidden.value = false
  else return
  lastY = y
}

function onScroll() {
  if (!frame) frame = requestAnimationFrame(update)
}

onMounted(() => {
  lastY = window.scrollY
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <!-- a keyboard visitor who tabs into the hidden bar brings it back -->
  <header
    class="sticky top-0 z-50 border-b-[3px] border-ink bg-board transition-transform duration-200 ease-out motion-reduce:transition-none"
    :class="{ '-translate-y-[calc(100%+0.5rem)]': hidden }"
    @focusin="hidden = false"
  >
    <nav
      class="mx-auto flex h-16 max-w-[1344px] items-center justify-between gap-4 px-5 md:px-10"
      :aria-label="nav.label"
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

      <div class="flex items-center gap-3">
        <!-- EN | HU: the page's own language is filled in -->
        <ul class="lang-switch flex bg-plate" :aria-label="languageSwitch.label">
          <li v-for="option in languageSwitch.options" :key="option.code">
            <a
              :href="localePaths[option.code]"
              :hreflang="option.code"
              :lang="option.code"
              :title="option.name"
              :aria-label="option.name"
              :aria-current="option.code === locale ? 'page' : undefined"
              class="block px-2 py-1.5 text-[0.85rem] leading-none font-extrabold tracking-[0.04em] no-underline"
              :class="option.code === locale ? 'bg-ink text-plate' : 'hover:underline'"
              @click="keepSection"
              >{{ option.label }}</a
            >
          </li>
        </ul>

        <!-- where the row is short (phones, and tablets with the links) the tag shows only its
             envelope, so the language switch fits beside it -->
        <a
          :href="`mailto:${email}`"
          class="tag py-2 pr-3.5 pl-8 text-[0.95rem] whitespace-nowrap"
          :title="nav.button"
        >
          <Mail class="size-4" />
          <span class="sr-only sm:not-sr-only md:sr-only lg:not-sr-only">{{ nav.button }}</span>
        </a>
      </div>
    </nav>
  </header>
</template>

<style scoped>
/* The same 2px ink outline as the plate buttons, drawn around both options. */
.lang-switch {
  box-shadow: inset 0 0 0 2px var(--color-ink);
  padding: 2px;
}
</style>
