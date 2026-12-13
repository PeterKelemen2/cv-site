# cv-site

Personal portfolio site for petidev.hu. Vue 3, Vite and Tailwind CSS 4, one page
(`src/views/HomeView.vue`). Deployed as a Docker image (see `.github/workflows/deploy.yaml`).

Tailwind runs through `@tailwindcss/vite`. There is no `tailwind.config.js`: theme values
(fonts) live in the `@theme` block in `src/style.css`.

## CONTENT.md is the source of truth for text

`CONTENT.md` holds every piece of text on the page: meta tags, navbar, hero, projects,
smaller projects, skills, contact and footer, with every link and label. The page must be
rebuildable from it. Keep the two in sync in both directions:

- **A content change starts in `CONTENT.md`.** When the user asks to change, add or remove
  text, a project, a stat, a link or a label, edit `CONTENT.md` first, then mirror the change
  in the code.
- **A code change that changes visible text updates `CONTENT.md` in the same change.** This
  includes new labels added by a new component, a removed section, a renamed button and a
  reordered list.
- Before you finish a task that touched any of the files below, compare them with
  `CONTENT.md` and fix any drift.

Where the text lives in the code:

| Text | File |
| --- | --- |
| Title, description, Open Graph and Twitter tags | `index.html` |
| Navbar, hero, section headings, card labels, skills, contact, footer | `src/data/site.js` |
| Project cards and smaller projects | `src/data/projects.js` |

Keep text out of the components. A new string goes into `src/data/` and into `CONTENT.md`,
and the component reads it from there.

Not in `CONTENT.md`: colors (`cardColors`, tech `colors`, skill group `colors`), layout and
animation. Those belong to the code.

## Writing the text

Follow the writing rules at the top of `CONTENT.md`. In short: first person, plain words,
short sentences, real numbers taken from the project repos, no marketing filler. Do not
invent stats, users or claims. When a number in the text comes from a project (test count,
image size, version), check it against that project before you change it.

Project sources on this machine:

| Project | Path |
| --- | --- |
| Reframe | `/mnt/Data/Programming/reframe/` |
| VortexDL | `/mnt/Data/Programming/VortexDL/` |
| BlackBox Mod Manager | `/home/peti/Programming/blackbox_mod_manager/` |
| DotNetObd | `/mnt/Data/Programming/DotNetObd/` |

The smaller projects (plasma-snow, Excavator, FarmAssist) exist only on GitHub.

## Tech tile icons

`ProjectCard.vue` maps technology names to SVGs in `src/assets/tech/` (`techIcons`). A
technology without an entry shows an empty tile. When you add a technology, add an icon or
map it to an existing one.

## Project mockups

Each project card shows a motion mockup of the project's UI. `ProjectMock.vue` draws the
window frame and picks the mockup by the project's slug from `src/components/mocks/`, one
file per project (`ReframeMock.vue`, `VortexdlMock.vue`, `BmmMock.vue`, `DotnetobdMock.vue`).
To add one, create the file and add it to the `mocks` map in `ProjectMock.vue`. A mockup
fills its parent and must stop its animation under `prefers-reduced-motion`.

Every mockup is a replica of the project's real UI and uses `mocks/useMockStage.js`: it lays the stage
out at a fixed design width and scales it to fit, runs the loop only while the mock is on
screen, fades between loops, and moves the pointer (`MockCursor.vue`) between targets bound
with `:ref="target('name')"`. A replica copies the project's own layout and colour tokens
(from its `DESIGN.md` and frontend CSS) and draws words as skeleton bars. To check one
moment of a loop in the browser, call `stop()` and `seek(t)` on the component. DotNetObd's
gauges live in `mocks/obd/`; its dashboard shows a neutral pulse emblem where the original
app shows a car brand, and the site keeps it that way (no car-specific branding).

## Icons and routing

There is no icon or router package. `src/icons/index.js` holds the Lucide icons the site
uses, copied as small components: to use a new icon, copy its shapes from lucide.dev into
that file. `src/router/router.js` is a small router modelled on VortexDL's; the routes are in
`src/router/index.js`.

## Commands

```sh
npm run dev           # dev server
npm run build         # production build
npm run lint          # oxlint
npm run format        # oxfmt on src/
npm run format:check  # oxfmt, report only
```
