# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring managers, recruiters and engineers who look Péter Kelemen up. He is not actively looking
for a role: the site is his CV on the web, for anyone who finds his name on LinkedIn, GitHub or
a CV. They arrive usually on a laptop at work, sometimes on a phone between meetings. They
skim: they want to know in seconds what he builds, at what level, and with which tools, and
then decide whether to get in touch. The page does not say he is looking for a job.

## Product Purpose

A one-page portfolio for petidev.hu. It shows four real projects he built for himself (Reframe,
VortexDL, BlackBox Mod Manager, DotNetObd), a few smaller ones, the tools he uses, and how to
reach him. Success: someone who looks him up understands his work and can email him.

## Positioning

Every project is a working tool he built because he wanted it himself: a video converter for
his media server, a downloader for his home network, a mod manager for the racing games he
grew up with, a live dashboard for his car. Each card proves it with a motion replica of the
project's real UI and real numbers from the repos (for example VortexDL's image download, 270 MB in
Python and 14 MB in Go). Another developer's portfolio could not truthfully copy these projects
or numbers.

## Operating Context

Visitors read the page once, top to bottom or by jumping to a section from the navbar. The
main action is email (`mailto:`); GitHub is the second. The page must work equally well at
desktop width and on a phone.

## Capabilities and Constraints

- Vue 3, Vite and Tailwind CSS 4 (through `@tailwindcss/vite`, theme in `src/style.css`).
  Static build served from a Docker image.
- `CONTENT.md` is the source of truth for every piece of visible text. Text lives in
  `src/data/`, never in components.
- No icon or router package: icons are copied Lucide shapes in `src/icons/index.js`.
- Section order stays: Hero, Projects, Smaller projects, Skills, Contact, on one page.
- Two languages: English at `/` (the default) and Hungarian at `/hu/`, the same page with the
  same sections. The CV comes in both languages too.
- Each project card keeps the card text framework in `CLAUDE.md` (tagline, one stat, one
  description, exactly five highlights, two to four technologies shown on click) and its
  line-count limits.
- Each project card keeps its animated UI replica (`src/components/mocks/`), driven by
  `useMockStage.js`. The replicas copy each project's own UI colours, so they stay dark
  inside a frame whatever the page around them looks like. They stop under
  `prefers-reduced-motion`.

## Brand Commitments

- Voice: first person, plain words, short sentences, real numbers only, no marketing filler
  (see the writing rules at the top of `CONTENT.md`).
- The existing `</>` petidev logo, favicon and OG image are not binding and may be replaced.
- The owner does not want a dark-themed site and does not want a flashy one (heavy motion,
  big gradients, glow, agency style).

## Evidence on Hand

- Project facts, numbers and links: `CONTENT.md`, checked against the project repos listed in
  `CLAUDE.md`.
- Four animated UI replicas in `src/components/mocks/`.
- No testimonials, employers, clients, logos or metrics beyond those in `CONTENT.md`. Do not
  invent any.
- No photo of the owner in the repo.

## Product Principles

1. The work is the argument: the projects and their real UIs lead, decoration does not.
2. Facts over adjectives: every claim is a number or a feature that exists in the repo.
3. Fast to skim: a hiring manager gets who, what and how to reach him within one screen.
4. Email is always one step away.

## Accessibility & Inclusion

Motion stops under `prefers-reduced-motion`. Text meets WCAG AA contrast.
