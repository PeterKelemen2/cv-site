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

## Project card framework

Every project card follows the same shape, so the cards look alike and have the same height.
Use these limits whenever you write or revise a project. Count characters with spaces. The
line counts are at desktop width (1280 px viewport, 908 px card body, 287 px highlights
column), measured in the browser.

| Part | Count | Length | On screen |
| --- | --- | --- | --- |
| Tagline | 1 | 4–8 words, at most 45 characters, no period | 1 line |
| Highlights | exactly 5 | 8–12 words, 45–70 characters each, no period | 2 lines each |
| Description | 1 paragraph | 2–4 sentences, 45–60 words, 250–330 characters | 3 rows |
| Architecture | 1 | 4–5 stages joined with `→`, at most 72 characters | 1 line |
| Stats | exactly 4 | label 1–2 lowercase words, value at most 16 characters | 1 row of tiles |
| Technologies | 2–4 | 30–50 words each, 2–4 sentences | panel on click |

Why these numbers: the highlights column sets the height of the card, and the mockup
stretches to match it. Five highlights of two lines each give every card the same height.
A highlight over about 72 characters wraps to a third line, and a sixth highlight makes the
card about 200 px taller than the others.

What each part says:

- **Tagline:** what the project is, as a noun phrase. Example: "Self-hosted front end for yt-dlp".
- **Highlights:** one feature or fact each, starting with the thing itself, not with "I".
  Put the most distinctive one first. Do not repeat what the description or the stats
  already say.
- **Description:** sentence 1 says what it is and who it is for. The next sentences say why
  it exists or what makes it different. End with where it runs or one real number.
- **Architecture:** the path of data or control from UI to the lowest layer.
- **Stats:** four facts that can be checked in the repo (version, test count, image size,
  license, runtime). Use the same label for the same kind of fact on different cards
  (`tests`, `license`, `stack`).
- **Technologies:** what this technology does in this project, with versions and concrete
  parts, not what the technology is in general.

Smaller projects: 1–2 sentences, 10–20 words, and two technologies joined with ` · `.

When the content does not fit, cut or merge highlights and shorten sentences. Do not change
the layout or the font size to make the text fit. Before you finish, count the words and
characters of every part you changed. If you changed a highlight or the description, check
the line counts in the browser at 1280 px.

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
