<script setup>
import SectionHeading from '@/components/SectionHeading.vue'
import { FileText, GithubMark, LinkedinMark, Mail } from '@/icons'
import { contactSection, cvUrl, email, githubUrl, linkedinUrl } from '@/data/site'

const [emailUser, emailDomain] = email.split('@')
</script>

<template>
  <section id="contact" class="scroll-mt-24">
    <SectionHeading :title="contactSection.title" />
    <div class="plate flex flex-col gap-8 p-5 sm:p-6 md:p-10">
      <p class="max-w-[52ch] text-xl leading-relaxed font-medium md:text-2xl">
        {{ contactSection.text }}
      </p>
      <!-- email first, on its own row; the other links follow under it -->
      <div class="flex flex-col items-start gap-5">
        <a
          :href="`mailto:${email}`"
          class="tag max-w-full py-3.5 pr-3.5 pl-8 text-[0.9375rem] sm:pr-5 sm:text-lg md:pr-6 md:text-xl"
        >
          <Mail class="size-5 shrink-0" />
          <!-- on a very narrow screen the address may wrap, but only at the @ -->
          <span
            ><span class="whitespace-nowrap">{{ emailUser }}</span><wbr /><span
              class="whitespace-nowrap"
              >@{{ emailDomain }}</span
            ></span
          >
        </a>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-3">
          <a :href="cvUrl" target="_blank" rel="noopener" class="plate-button px-4 py-3.5 text-lg">
            <FileText class="size-5" />
            <span>{{ contactSection.cvLabel }}</span>
          </a>
          <a
            :href="githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="plate-button px-4 py-3.5 text-lg"
          >
            <GithubMark class="size-5" />
            <span>{{ contactSection.githubLabel }}</span>
          </a>
          <a
            :href="linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="plate-button px-4 py-3.5 text-lg"
          >
            <LinkedinMark class="size-5" />
            <span>{{ contactSection.linkedinLabel }}</span>
          </a>
        </div>
      </div>
      <p class="border-t border-plate-rule pt-4 text-[0.9375rem] font-semibold text-ink-soft">
        {{ contactSection.footer }}
      </p>
    </div>
  </section>
</template>
