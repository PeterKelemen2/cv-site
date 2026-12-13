<script setup>
import { reactive } from 'vue'
import ProjectMock from '@/components/ProjectMock.vue'
import { ArrowDown, FileText, GithubMark, LinkedinMark, Mail, MapPin } from '@/icons'
import { hero, workHistory, email, cvUrl, githubUrl, linkedinUrl } from '@/data/site'
import { projects, otherProjects } from '@/data/projects'

// The moment of each replica's loop that its thumbnail shows, in seconds.
const posterAt = { reframe: 4.6, vortexdl: 7.5, bmm: 12.2, dotnetobd: 6.4 }

// A thumbnail plays its loop while it is hovered or focused.
const playing = reactive({})

const nameLines = hero.name.split(' ')
</script>

<template>
  <section
    id="home"
    class="mx-auto grid max-w-[1120px] grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-16 px-5 pt-10 pb-20 md:px-10 md:pt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:pb-24"
  >
    <div class="flex flex-col">
      <h1>
        <span class="stencil block text-[min(5.5rem,14vw)] lg:text-[min(4.25rem,5.3vw)]">
          <span v-for="line in nameLines" :key="line" class="block">{{ line }}</span>
        </span>
      </h1>

      <p class="plate mt-7 self-start px-4 py-2.5 text-[1.05rem] leading-snug font-bold md:text-lg">
        {{ hero.role }}
      </p>

      <!-- the actions come before the intro, so they show on a laptop screen:
           the profile links on the first row, the jump to the projects and email on the second -->
      <div class="mt-6 flex flex-col items-start gap-3">
        <div class="flex flex-wrap items-center gap-x-3 gap-y-3">
          <a
            :href="githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="plate-button px-3.5 py-3 text-base"
          >
            <GithubMark class="size-5" />
            <span>{{ hero.githubButton }}</span>
          </a>
          <a
            :href="linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="plate-button px-3.5 py-3 text-base"
          >
            <LinkedinMark class="size-5" />
            <span>{{ hero.linkedinButton }}</span>
          </a>
          <a
            :href="cvUrl"
            target="_blank"
            rel="noopener"
            class="plate-button px-3.5 py-3 text-base"
          >
            <FileText class="size-5" />
            <span>{{ hero.cvButton }}</span>
          </a>
        </div>
        <!-- the email tag hangs from "See projects": its cord reaches 1rem to the left with the
             peg 0.25rem in, so a 0.75rem gap puts the peg on the button's edge -->
        <div class="flex flex-wrap items-center gap-x-3 gap-y-3">
          <a href="#projects" class="plate-button plate-button-soft px-3.5 py-3 text-base">
            <ArrowDown class="size-5" />
            <span>{{ hero.projectsButton }}</span>
          </a>
          <a :href="`mailto:${email}`" class="tag py-3 pr-5 pl-9 text-lg">
            <Mail class="size-5" />
            <span>{{ hero.emailButton }}</span>
          </a>
        </div>
      </div>

      <div class="plate mt-7 p-6 md:p-7">
        <p class="max-w-[60ch] text-[1.0625rem] leading-relaxed">{{ hero.intro }}</p>
        <p
          class="mt-5 flex items-center gap-2 border-t border-plate-rule pt-4 text-[0.95rem] font-semibold text-ink-soft"
        >
          <MapPin class="size-4" />
          <span>{{ hero.location }}</span>
        </p>
      </div>

      <!-- the work history, labelled like the "Smaller projects" rail across from it -->
      <div class="mt-10">
        <h2 class="stencil block text-[0.8rem]">{{ workHistory.title }}</h2>
        <ul class="plate mt-2.5">
          <li
            v-for="item in workHistory.items"
            :key="item.name"
            class="border-b border-plate-rule px-6 py-3.5 last:border-b-0 md:px-7"
          >
            <p class="flex flex-wrap items-baseline justify-between gap-x-4">
              <span class="font-bold">{{ item.name }}</span>
              <span class="text-[0.9rem] font-semibold text-ink-soft tabular-nums">{{
                item.dates
              }}</span>
            </p>
            <p class="mt-0.5 text-[0.95rem]">{{ item.text }}</p>
          </li>
        </ul>
      </div>
    </div>

    <div class="flex flex-col">
      <!-- the rows are spaced by each tile's bottom padding, not a row gap: a row gap would also
           run between the rows inside each tile's subgrid -->
      <ul class="grid grid-cols-2 gap-x-5 pt-5 md:gap-x-7">
        <li
          v-for="(project, index) in projects"
          :key="project.slug"
          class="tool group row-span-3 grid grid-rows-subgrid gap-y-0 pb-11 lg:pb-14"
          @mouseenter="playing[project.slug] = true"
          @mouseleave="playing[project.slug] = false"
          @focusin="playing[project.slug] = true"
          @focusout="playing[project.slug] = false"
        >
          <!-- a click on the screen opens the large preview; the name goes to the card -->
          <div class="outline-slot">
            <div class="tool-screen aspect-16/10 lg:aspect-4/3">
              <ProjectMock
                :variant="project.slug"
                :name="project.name"
                :poster="posterAt[project.slug]"
                :playing="!!playing[project.slug]"
                compact
                enlarge
              />
            </div>
          </div>
          <!-- each tile spans three rows of the board (screen, name, tagline) on a subgrid, so
               the tiles of a row share the name row: a two-line name moves both taglines down,
               and the number sits in the middle of the name row, beside one line or two -->
          <a
            :href="`#${project.slug}`"
            class="row-span-2 grid grid-rows-subgrid gap-y-0 no-underline"
          >
            <span class="mt-3 flex items-center gap-2.5 lg:mt-3.5">
              <span
                class="stencil text-lg leading-none md:text-2xl md:leading-none lg:text-[1.75rem]"
                >{{ String(index + 1).padStart(2, '0') }}</span
              >
              <span
                class="stencil text-[0.8rem] leading-tight group-hover:underline md:text-[0.95rem] lg:text-[1.05rem]"
                >{{ project.name }}</span
              >
            </span>
            <!-- what the project is, so the board says what each tool does; it takes the tile's
                 full width, so a narrow phone tile does not break it mid-word -->
            <span
              class="plate mt-1.5 self-start justify-self-start px-2 py-0.5 text-[0.85rem] leading-snug font-semibold text-balance md:text-[0.9rem] lg:mt-2 lg:px-2.5 lg:py-1 lg:text-base"
              >{{ project.tagline }}</span
            >
          </a>
        </li>
      </ul>

      <div>
        <span class="stencil block text-[0.8rem]">{{ hero.railTitle }}</span>
        <!-- the rail, with each name hanging from it on a cord -->
        <div class="mt-2.5 flex flex-wrap gap-x-3 gap-y-3 border-t-[3px] border-ink pt-4 pl-3">
          <a
            v-for="item in otherProjects"
            :key="item.name"
            href="#smaller"
            class="rail-tag plate px-2.5 py-1 text-sm font-semibold no-underline hover:underline"
            >{{ item.name
            }}<span v-if="item.downloads" class="font-extrabold">
              · {{ item.downloads.value }} {{ item.downloads.label }}</span
            ></a
          >
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.rail-tag {
  position: relative;
}
.rail-tag::before {
  content: '';
  position: absolute;
  bottom: 100%;
  left: 50%;
  width: 2px;
  height: 1rem;
  margin-left: -1px;
  background-color: var(--color-ink);
}

/* The signature move: a hung tool lifts off its pegs and its painted outline shows. */
.tool-screen {
  position: relative;
  transition:
    transform 160ms var(--ease-out-expo),
    box-shadow 160ms var(--ease-out-expo);
}
.tool .outline-slot {
  background-color: var(--color-board-deep);
}
.tool:hover .tool-screen,
.tool:has(:focus-visible) .tool-screen {
  transform: translateY(-7px);
  box-shadow: var(--shadow-lifted);
}

@media (prefers-reduced-motion: reduce) {
  .tool-screen {
    transition: none;
  }
}
</style>
