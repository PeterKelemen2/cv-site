# cv-site

Personal portfolio site for petidev.hu. Vue 3, Vite and Tailwind CSS 4, one page
(`src/views/HomeView.vue`). Deployed as a Docker image (see `.github/workflows/deploy.yaml`).

Tailwind runs through `@tailwindcss/vite`. There is no `tailwind.config.js`: theme values
(colours, fonts, shadows) live in the `@theme` block in `src/style.css`, with the shared
component classes (`stencil`, `plate`, `tag`, `plate-button`, `outline-slot`). The font is
Archivo, self-hosted from `src/assets/fonts/` with its weight and width axes.

The visual system is described in `DESIGN.md` and the product in `PRODUCT.md`. The page is a
workshop shadow board: a green pegboard, black-green stencil ink, white plates for all reading
text, and safety orange for the email action only.

## CONTENT.md is the source of truth for text

`CONTENT.md` holds every piece of text on the page: meta tags, navbar, hero, projects,
smaller projects, skills, contact and footer, with every link and label. The page must be
rebuildable from it. Keep the two in sync in both directions:

- **A content change starts in `CONTENT.md`.** When the user asks to change, add or remove
  text, a project, a link or a label, edit `CONTENT.md` first, then mirror the change
  in the code.
- **A code change that changes visible text updates `CONTENT.md` in the same change.** This
  includes new labels added by a new component, a removed section, a renamed button and a
  reordered list.
- Before you finish a task that touched any of the files below, compare them with
  `CONTENT.md` and fix any drift.

Where the text lives in the code:

| Text | File |
| --- | --- |
| Title, description, Open Graph and Twitter tags | `index.html` (English), `hu/index.html` (Hungarian) |
| Navbar, hero, section headings, card labels, skills, contact, footer | `src/data/site.js` |
| Project cards and smaller projects | `src/data/projects.js` |
| Real UI labels inside the mockups | `src/data/mocks/<slug>.js` |

Keep text out of the components. A new string goes into `src/data/` and into `CONTENT.md`,
and the component reads it from there.

Not in `CONTENT.md`: colours, layout and animation. Those belong to the code.

## Two languages

The site is in English at `/` and in Hungarian at `/hu/`. Each is its own HTML entry
(`index.html`, `hu/index.html`, both in `build.rollupOptions.input` in `vite.config.js`) with
its own `<html lang>`, title, description and `hreflang` links. Both load the same app;
`src/i18n.js` reads the language from `<html lang>`, once per page load. The EN | HU switch in
the navbar loads the other page and keeps the `#section`. So that the reload never flashes,
each HTML file paints the board colour inline, the app script is render-blocking (a plugin in
`vite.config.js` adds `blocking="render"`), `src/main.js` scrolls to the `#section` before the
first paint, and a short view-transition fade covers the swap (`src/style.css`).

- **Every string in `src/data/` is `L(en, hu)`.** A new string gets both languages at once.
  Names, technologies, URLs and labels that are the same in both stay plain strings.
- **`CONTENT.hu.md` is the source of truth for the Hungarian text,** as `CONTENT.md` is for
  the English. It mirrors `CONTENT.md` section by section and holds only the text; layout,
  links and behaviour are described once, in `CONTENT.md`. A text change goes into both files,
  then into `L(en, hu)`.
- **Hungarian conventions:** the name is "Kelemen Péter". Prefer neutral forms over addressing
  the reader ("Elég beilleszteni…", "Részletek kattintásra"). Keep the English technical terms
  Hungarian developers use (build, deploy, sidecar, prompt engineering).
- **The card framework applies to the Hungarian text too.** Hungarian words run longer, so
  check the Hungarian page at 1280 px as well: one-row headers, two-line highlights,
  three-row descriptions. Shorten the Hungarian; do not change the layout.

## Writing the text

Follow the writing rules at the top of `CONTENT.md`. In short: first person, plain words,
short sentences, real numbers taken from the project repos, no marketing filler. Do not
invent numbers, users or claims. When a number in the text comes from a project (image size,
idle RAM, version), check it against that project before you change it.

Project sources on this machine:

| Project | Path |
| --- | --- |
| Reframe | `/mnt/Data/Programming/reframe/` |
| VortexDL | `/mnt/Data/Programming/VortexDL/` |
| BlackBox Mod Manager | `/home/peti/Programming/blackbox_mod_manager/` |
| DotNetObd | `/mnt/Data/Programming/DotNetObd/` |

The smaller projects (plasma-snow, Gameplay Time Tracker) exist only on GitHub.

## Project card framework

Every project card follows the same shape, so the cards look alike and have the same height.
Use these limits whenever you write or revise a project. Count characters with spaces. The
line counts are at desktop width (1280 px viewport, 1040 px card body, 261 px highlights
text column), measured in the browser.

| Part | Count | Length | On screen |
| --- | --- | --- | --- |
| Tagline | 1 | 4–8 words, at most 45 characters, no period | 1 line |
| Stat | 1 | a figure of at most 12 characters, a label of at most 28 | header, beside the name |
| Highlights | exactly 5 | 8–12 words, 45–70 characters each, no period | 2 lines each |
| Description | 1 paragraph | 2–4 sentences, 45–60 words, 250–330 characters | 3 rows |
| Technologies | 2–4 | 30–50 words each, 2–4 sentences | panel on click |

Why these numbers: the highlights column sets the height of the card, and the mockup
stretches to match it. Five highlights of two lines each give every card the same height
(the chip area keeps room for two rows of technologies for the same reason). A highlight
over about 70 characters wraps to a third line, and a sixth highlight makes the card about
50 px taller than the others. The header (number, name, tagline, stat, GitHub) must stay one
row at 1280 px: BlackBox Mod Manager's long name leaves the least room for the stat.

What each part says:

- **Tagline:** what the project is, as a noun phrase. Example: "Self-hosted front end for yt-dlp".
- **Stat:** the one fact that shows the problem the project solves or a result that took a
  deliberate decision, as a short figure with a label. Examples: "1 setup" / "Encodes a whole
  season", "270 → 14 MB" / "Image, Python to Go". Not a count of tests, files, records or
  dependencies: those grow on their own and impress no one. The highlights do not repeat
  it; the description may give its context.
- **Description:** it comes right under the header, before the mockup and the highlights,
  so a reader who knows none of the tools must understand it. Sentence 1 says what it is and
  who it is for. The next sentences say why it exists or what makes it different. End with
  where it runs or one real number.
- **Highlights:** one feature or fact each, starting with the thing itself, not with "I".
  Say why it matters in the same line where it fits ("…, so a failure never breaks the
  game"). Put the most distinctive one first. Do not repeat what the description already
  says.
- **Technologies:** what this technology does in this project, with versions and concrete
  parts, not what the technology is in general.

Smaller projects: 1–2 sentences, 10–20 words, and two technologies joined with ` · `.

When the content does not fit, cut or merge highlights and shorten sentences. Do not change
the layout or the font size to make the text fit. Before you finish, count the words and
characters of every part you changed. If you changed a highlight or the description, check
the line counts in the browser at 1280 px.

## Page outline and search

Each HTML entry ships the whole text in its `<div id="app">`: at build (and in dev) the
`page-outline` plugin in `vite.config.js` writes `build/outline.js`'s rendering of `src/data/`
there, in the page's language, as plain semantic HTML (the same `h1`–`h4` levels as the app).
Search engines and browsers without JavaScript read it; with JavaScript the app replaces it,
and the inline `.js .page-outline { display: none }` rule hides it until then. It has no text
of its own, so there is nothing to keep in sync, but a new section or field on the page needs
a line in `build/outline.js`. Outside a browser `L(en, hu)` returns `{ en, hu }`, which is why
`src/data/` imports `../i18n.js` by a relative path.

`public/robots.txt` and `public/sitemap.xml` (both pages, with `hreflang`) and a canonical link
in each HTML entry complete it. A new page means a new `<url>` in the sitemap.

## Release tags

A project card shows its latest GitHub release beside the tagline, and a smaller project
shows it after its tech. `src/components/releases.js` (`useRelease(githubUrl)`) reads it from
the GitHub API when the page loads and keeps it in localStorage for 6 hours (an answer of
"no release" for only 10 minutes, so a first release shows up soon), so a new release needs
no change here. Drafts and tags that do not start with a version number are skipped;
pre-releases count. A repo with no release, or a failed request, shows nothing. Do not write
version numbers into `src/data/` or into the descriptions.

## CV

`cv/cv.typ` is the CV, in Typst (template `@preview/basic-resume`), and `cv/cv.hu.typ` is its
Hungarian copy. `npm run cv` compiles them to `public/peter-kelemen-cv.pdf` and
`public/kelemen-peter-oneletrajz.pdf`, which the hero and contact buttons link to (`cvUrl` in
`src/data/site.js` picks the one for the page's language). Commit the PDFs with the sources:
the Docker build does not run Typst. The repo is public, so the CVs hold no phone number.
Keep the two CVs in step (same entries, facts and order), and when a project fact or number
changes in `CONTENT.md`, change it in both and rebuild.

## Tech tile icons

`ProjectCard.vue` maps technology names to SVGs in `src/assets/tech/` (`techIcons`). A
technology without an entry shows an empty tile. When you add a technology, add an icon or
map it to an existing one.

## Project mockups

Each project card shows a motion mockup of the project's UI. `ProjectMock.vue` draws the
window frame and picks the mockup by the project's slug from `src/components/mocks/`, one
file per project (`ReframeMock.vue`, `VortexdlMock.vue`, `BmmMock.vue`, `DotnetobdMock.vue`).
To add one, create the file and add it to the `mocks` map in `ProjectMock.vue`, and give it
a poster time in `posterAt` in `HeroSection.vue`. A mockup fills its parent and must stop its
animation under `prefers-reduced-motion`.

The hero board shows each mockup as a still thumbnail: `ProjectMock` with `poster` (seconds
into the loop) provides `MOCK_POSTER`, and `useMockStage` then renders that one frame and
plays the loop only while `playing` is true (hover or focus).

`ProjectMock` with `enlarge` (hero thumbnails and project cards) puts a button over the
screen, under the title bar, that sets `viewing` in `src/components/viewer.js` to the slug.
`HomeView` then renders `MockViewer.vue`, a modal `<dialog>` with the mockup at a fixed 3:2
shape (the shape of the card mockups), as large as the window allows. On a phone it fills the
screen with the header as a column beside the mockup; held upright (portrait, under 768 px)
the whole board is turned a quarter clockwise with a CSS transform, and the viewer provides
`MOCK_ROTATED` so `useMockStage` maps the pointer's target positions back to the stage.

Without `poster`, `ProjectMock` provides `MOCK_PAUSED` (a boolean ref) and shows a
play/pause button in its title bar: `useMockStage` runs the loop while the mock is on
screen and not paused. Under `prefers-reduced-motion` the ref starts true, so the mock shows
its still frame until the visitor presses play.

Every mockup is a replica of the project's real UI and uses `mocks/useMockStage.js`: it lays the stage
out at a fixed design width and scales it to fit, runs the loop only while the mock is on
screen, fades between loops, and moves the pointer (`MockCursor.vue`) between targets bound
with `:ref="target('name')"`. A replica copies the project's own layout and colour tokens
(from its `DESIGN.md` and frontend CSS) and draws words as skeleton bars, except a few key
labels (headings, tabs, main buttons, states) that tell the story of the loop. Those are the
real app's own English words, copied from its source, kept in `src/data/mocks/<slug>.js` as
plain strings (the same on both language pages) and listed in the mockup's Preview entry in
`CONTENT.md`. Size them to read on the card (about 9–10 px on screen at 1280 px). To check one
moment of a loop in the browser, call `stop()` and `seek(t)` on the component.

The stage takes its height from the card row, which the highlights column sets. A replica
that has to show more than that sets `minHeight` (in design px) in `useMockStage`, binds
`rootStyle` on its root and adds the `md:pt-(--mock-min-h)` class: from md up the card then
grows to fit it. VortexDL uses this so its download form and Download button stay in view. DotNetObd's
gauges live in `mocks/obd/`; its dashboard shows a neutral pulse emblem where the original
app shows a car brand, and the site keeps it that way (no car-specific branding).

## Icons and routing

There is no icon or router package. `src/icons/index.js` holds the Lucide icons the site
uses, copied as small components: to use a new icon, copy its shapes from lucide.dev into
that file. `src/router/router.js` is a small router modelled on VortexDL's; the routes are in
`src/router/index.js` (`/` and `/hu`, both the home page).

## Commands

```sh
npm run dev           # dev server
npm run build         # production build
npm run cv            # both CVs: cv/*.typ -> public/*.pdf (needs typst)
npm run lint          # oxlint
npm run format        # oxfmt on src/
npm run format:check  # oxfmt, report only
```
