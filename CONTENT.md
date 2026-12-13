# Site content

This file is the ground truth for every piece of English text on petidev.hu. It lists the
text in the order the page shows it, with every link and label. The page can be rebuilt from
this file and the components in `src/`.

The site has two languages: English at `/` (default) and Hungarian at `/hu/`. The Hungarian
text is in `CONTENT.hu.md`, which mirrors this file section by section. Layout, links and
behaviour are described only here. In `src/data/` every string is `L(en, hu)`.

What this file does **not** hold: colors, layout, animation and other styling. Those stay in
the code.

Where each section lives in the code:

| Section | Code |
| --- | --- |
| Page meta | `index.html` (`hu/index.html` for Hungarian) |
| Navbar, hero, section headings, skills, contact, footer | `src/data/site.js` |
| Projects and smaller projects | `src/data/projects.js` |
| The real UI labels inside each mockup (English on both pages) | `src/data/mocks/<slug>.js` |

Writing rules for this site:

- First person, plain words, short sentences.
- Say what the thing does and why it exists. Use real numbers from the project, never
  invented ones.
- No filler words such as "seamless", "robust", "passionate" or "cutting-edge".
- Few em dashes. Use a period or a colon instead.

---

## Page meta (`index.html`)

- **Title:** Péter Kelemen | Software developer | petidev
- **Description:** Péter Kelemen, software developer. Projects: Reframe, VortexDL, BlackBox Mod Manager and DotNetObd.
- **Open Graph / Twitter title:** same as the title
- **Site name (`og:site_name`):** petidev (Discord shows it above the title)
- **Open Graph / Twitter description:** same as the description
- **Open Graph image:** `https://petidev.hu/og-image.png`, an absolute URL, since chat apps
  and social sites do not resolve a relative one (1200 × 630: PÉTER KELEMEN, a "Software developer" plate and "petidev.hu", beside the four project thumbnails numbered 01–04 with their names)
- **Favicon:** `/favicon.svg`, `/favicon-32x32.png`

- **CV:** `/peter-kelemen-cv.pdf`, built from `cv/cv.typ` (Typst) with `npm run cv`; the
  Hungarian page links `/kelemen-peter-oneletrajz.pdf`, built from `cv/cv.hu.typ`. The CVs are
  their own documents and are not mirrored here, but their project facts and numbers must
  match this file. They hold no phone number.
- **Canonical and `og:url`:** `https://petidev.hu/` (the Hungarian page: `https://petidev.hu/hu/`).
- **Search:** `/robots.txt` allows everything and points to `/sitemap.xml`, which lists both
  pages with their `hreflang` alternates. Each HTML file also carries the page's whole text as
  a plain outline in `<div id="app">`, generated from `src/data/` at build time, for search
  engines and browsers without JavaScript; the app replaces it.
- **Languages:** `<link rel="alternate" hreflang>` to `https://petidev.hu/` (en, x-default)
  and `https://petidev.hu/hu/` (hu); `og:locale` en_US with hu_HU as the alternate.

---

## Navbar

- **Wordmark:** petidev → scrolls to `#home`
- **Links:** Home (`#home`), Projects (`#projects`), Skills (`#skills`), Contact (`#contact`)
- **Button:** Email me → `mailto:peter.kelemen456@gmail.com`
- **Language switch:** EN | HU, beside the button. The page's own language is filled in. EN →
  `/`, HU → `/hu/`, keeping the section in the address (for example `#projects`). Screen
  reader label of the group: "Language"; of each option: "English", "Magyar".
- On phones the links are hidden; the wordmark, the language switch and the button stay, and
  the button shows only its envelope icon (its text stays for screen readers). Tablets show the
  links and the icon-only button; from 1024 px the button shows its text again.
- The bar stays at the top of the window, but slides away once the visitor scrolls down and
  comes back as soon as they scroll up (and always near the top of the page, or when a
  keyboard visitor tabs into it).

---

## Hero (`#home`)

- **Heading:** Péter Kelemen
- **Role line:** Software developer: desktop apps, backends and web UIs in C#, Python, Go
  and Vue.
- **Buttons** (under the role line, before the intro, so they show on a laptop screen), in two
  rows. First row:
  - GitHub → `https://github.com/PeterKelemen2`
  - LinkedIn → `https://www.linkedin.com/in/p%C3%A9ter-kelemen-b53167266/`
  - CV (PDF) (with a document icon) → `/peter-kelemen-cv.pdf`, in a new tab

  Second row:
  - See projects (with a down arrow icon) → scrolls to `#projects`
  - Email me → `mailto:peter.kelemen456@gmail.com`
- **Intro:**
  > At work I do full-stack and DevOps: web apps in Python and Vue, deployed to Google Cloud,
  > and now and then AI features such as chatbots and MCP servers. In my own time I build the
  > tools I want for my media server, my home network, my car and the racing games I grew up
  > with.
- **Location line:** Debrecen, Hungary (CET)
- **Work history:** a plate under the intro, with the stencil label "Work and education" above
  it (like the "Smaller projects" rail across from it). One row per entry: the employer or
  school in bold, the dates at the right, and one line under them. The full history, with the
  job titles, is in the CV.
  | Name | Dates | Line |
  | --- | --- | --- |
  | Dataexpert Services Kft. | Since Nov 2025 | Full-stack, DevOps and AI features |
  | Jakabnet Szoftverház Kft. | May to Oct 2025 | Full-stack web apps in C# and ASP.NET Core |
  | University of Debrecen | 2021 to 2025 | BSc in Computer Science |
- **The board:** the four projects hang beside the text as still previews of their UI, each
  with its number and name and, on a plate under them, its tagline (01 Reframe, 02
  VortexDL, 03 BlackBox Mod Manager, 04 DotNetObd; the taglines are the cards' own). A preview
  plays while it is hovered or focused. The number, name and tagline link to the card
  (`#reframe`, `#vortexdl`, `#bmm`, `#dotnetobd`).
  - **Preview button:** a click on a preview opens the large preview. Hover and focus show an
    enlarge icon. Screen reader label: "Enlarge preview: <project name>".
- **Large preview:** a dialog at nearly the size of the window. It shows the project's
  number, name and tagline, the mockup at full size (it plays from the start, with the same
  play/pause button as the cards) and two buttons:
  - See the project (with a down arrow icon) → closes the dialog and scrolls to `#<slug>`
  - Close (an X icon; Esc and a click outside also close it)

  On a phone the dialog fills the screen, and the number, name, tagline and buttons form a
  column beside the mockup, so the mockup gets the long side. On a phone held upright the
  whole dialog is turned a quarter clockwise: the visitor turns the phone to watch it.
- **Rail:** "Smaller projects", then the two names (plasma-snow, Gameplay Time Tracker), with
  Gameplay Time Tracker's downloads after its name in bold: "Gameplay Time Tracker · 1,200+
  downloads". Each one links to the smaller projects list (`#smaller`).

---

## Projects (`#projects`)

- **Title:** Projects

Each project card has the address `#<slug>` and shows, in order: its number (01–04), the
name, the tagline, its latest release (when the project has one), its stat (a large figure
with a short label under it) and a GitHub link.

- **Latest release:** a tag icon and the tag of the newest GitHub release (for example
  "v0.10.0"), beside the tagline. It links to that release. Screen reader label: "Latest
  release: <tag>". The page reads the tag from the GitHub API when it loads, so it follows new
  releases without a change here. Drafts and tags that do not start with a version number
  are skipped; pre-releases count. A project with no release shows nothing. Today: Reframe
  v0.10.0, VortexDL v0.2.3, BlackBox Mod Manager v0.1.0-alpha.5, plasma-snow v0.2.0, Gameplay
  Time Tracker v2.0.0.
Under them is the description, across the full width, on a plate. At the bottom of that plate,
under a thin rule, a calendar icon and the month of the project's first commit ("Since Oct
2026"). Under the description are two columns:
an animated mockup of the project's UI (two thirds of the width) and, next to it, the
highlights (under "Highlights") and the technologies (under "Built with", with the hint
"Click one for details" beside it). The mockup is on the left on the 1st and 3rd card and on
the right on the 2nd and 4th. A click on a technology shows its text (labelled "Role in
project") under the columns.

The mockup plays while it is on screen. A button at the right of its title bar pauses and
plays it (an icon; screen reader label "Pause preview: <project name>" or "Play preview:
<project name>"). Under reduced motion the mockup starts paused on a still frame. A click on
the mockup opens the same large preview as the hero board, with the same enlarge icon and
label ("Enlarge preview: <project name>").

### 1. Reframe

- **Slug:** reframe
- **Tagline:** Video converter for TV seasons and films
- **GitHub:** https://github.com/PeterKelemen2/reframe
- **Stat:** 1 setup / Encodes a whole season
- **Started:** Since Oct 2026
- **Description:**
  > I built Reframe to convert whole TV seasons for my media server. It keeps HandBrake's
  > presets and adds what HandBrake lacks: set up one episode and apply it to the season, check
  > the crop before you encode, and edit track names and languages. It runs as a desktop app on
  > Linux and Windows, or in Docker.
- **Highlights:**
  - Tracks match by language and role, so a reordered episode still works
  - A season grid shows which episode differs, such as a missing dub
  - Hung FFmpeg runs are killed with their process tree, freeing the queue
  - A fake FFmpeg injects faults, so the error paths are tested too
  - A choice of FFmpeg builds lets older NVIDIA cards keep GPU encoding
- **Preview:** a scaled replica of the Reframe workspace in its dark theme. Real labels from
  Reframe's English UI: Workspace and Queue on the nav rail, the Summary and Dimensions tabs,
  Crop, Crop mode with Automatic / Conservative / None / Manual, Preview, Programme, the "Add
  12 episodes to queue" button, and the Queue title with its Start button. The rest stays
  skeleton bars. A pointer opens Dimensions and picks automatic crop (the crop lines
  snap to the letterbox), adds the season to the queue (each episode gets a queued mark and
  the Queue badge counts to 12), then opens the queue and starts it. The programme playhead
  sweeps the coloured lanes the whole time. The loop takes 16 seconds.
- **Technologies:**
  - **Python:** The core and the server are Python 3.14. The core reads the source files,
    plans each job and builds the FFmpeg command. The server is FastAPI, with a WebSocket for
    queue progress. The `reframe` command line uses the same core.
  - **Vue:** The UI is Vue 3 with TypeScript, Pinia and PrimeVue. The same build runs in the
    browser and in the desktop app. Playwright runs every flow in Chromium, Firefox and
    WebKit, with accessibility checks.
  - **Tauri:** The desktop app is a Tauri 2 shell around the web UI, with the Python server as
    a sidecar. It adds native file dialogs, drag and drop, a tray icon, notifications and an
    updater. Builds: AppImage, deb and rpm for Linux, MSI and NSIS installers for Windows.
  - **Docker:** The Docker image runs the server on a NAS or home server, for amd64 and arm64.
    A second compose file sets it up for NVIDIA cards. FFmpeg is not in the image: the first
    start downloads a build you pick.

### 2. VortexDL

- **Slug:** vortexdl
- **Tagline:** Self-hosted front end for yt-dlp
- **GitHub:** https://github.com/PeterKelemen2/VortexDL
- **Stat:** 270 → 14 MB / Image, Python to Go
- **Started:** Since May 2026
- **Description:**
  > A web app for my home network that downloads videos and playlists with yt-dlp. Paste a
  > link and pick a quality: the file goes to your browser or the media library. It fetches
  > any link, so it is locked down like an internet-facing server. I rewrote it from Python to
  > Go, and it idles at about 20 MB of RAM.
- **Highlights:**
  - yt-dlp updates are signature-checked, so a tampered build never runs
  - A restart loses no jobs: the queue is a SQLite table
  - yt-dlp runs behind a proxy, so links can't reach my home network
  - ffmpeg is built without networking, so it cannot get around the proxy
  - A security change can't succeed without its line in the audit log
- **Preview:** a scaled replica of the VortexDL download page in its dark theme. The key
  labels are VortexDL's own words: the form's "Download" heading, "Paste", the qualities from
  Best to 360p, "Start download", "Your downloads", the job states "Downloading", "Ready" and
  "Failed", and "Save file". Everything else is drawn as skeleton bars. A pointer pastes a
  link, picks 1080p and starts the download. The new job slides into "Your downloads", gets
  its thumbnail and colour wash, and fills up (the wash is lit up to the progress) until it is
  ready. Then the pointer clicks Save file (the real app shows no toast after it, so neither
  does the replica). Under it, a playlist keeps downloading, next to a job saved to a server
  folder and a failed one. The loop takes 14.5 seconds.
- **Technologies:**
  - **Go:** The server is one Go binary: the HTTP API, sessions with argon2id password
    hashes, the job workers that run yt-dlp, and the yt-dlp version manager. It replaced a
    FastAPI, nginx and supervisord stack. The database migrates in place, so an old Python
    install upgrades with its data.
  - **Vue:** The frontend is Vue 3 and Tailwind CSS 4, built with Vite and embedded in the Go
    binary. Vue is its only runtime package: the router and the stores are local code. It
    follows jobs over Server-Sent Events and loads no remote images: the server re-encodes the
    thumbnails.
  - **Docker:** The image starts from scratch, with a static ffmpeg that I build for it with
    networking compiled out. It runs read-only, as a non-root user, with all capabilities
    dropped. The download is 14 MB, down from 270 MB for the Python image.

### 3. BlackBox Mod Manager

- **Slug:** bmm
- **Tagline:** Mod manager for six Need for Speed games
- **GitHub:** https://github.com/PeterKelemen2/BlackBoxModManager
- **Stat:** 3 → 1 / Mod formats, one deploy (loose files, ASI plugins and Binary scripts)
- **Started:** Since Aug 2026
- **Description:**
  > A mod manager for the six Need for Speed games that EA Black Box made, from Underground to
  > Undercover. Their mods come in three formats, and no manager handled all of them. Profiles
  > keep the mods and their order, and Revert puts the game back to vanilla. It runs on
  > Windows and under Wine.
- **Highlights:**
  - Installs go to a staging copy: a failure never breaks the game
  - Game files are hashed, so a deploy catches edits by other tools
  - A profile holds every answer, so a deploy asks no questions
  - Conflicts are checked per field, so two mods can share a file
  - A mod script can't write outside the game; risky commands are refused
- **Preview:** a scaled replica of the BlackBox Mod Manager window in its dark theme, with
  Most Wanted's colours glowing from the top-left corner. It shows the app's own English
  labels: the game (Need for Speed Most Wanted) and profile (Default), the tabs (Mod, Mod
  options, Loader, Conflicts, Log), each mod's kind (ASI or Binary), the amber "Changes not
  deployed yet." note and the Cancel, Deploy and Revert to vanilla buttons. Mod names, options
  and log lines stay skeleton bars. A pointer drags a Binary mod up the load order (the row it leaves becomes a
  dashed slot and a copy follows the pointer), switches a mod off, opens the Log tab and
  clicks Deploy. While the deploy runs, a Cancel button shows, Deploy spins and the log
  fills; when it ends, the amber "not deployed yet" note goes away. The loop takes 16
  seconds.
- **Technologies:**
  - **.NET:** The core is a .NET 10 library: the vanilla record, the staging copy and three
    install engines. Binary mods use my forks of Nikki and Endscript, moved to current .NET,
    with parallel compression: a texture save takes 15 s, not 46. A second route runs the
    user's own Binary 2.8.3.
  - **WPF:** The UI is WPF with the MVVM Toolkit: the mod list, the load order, the options of
    each mod and the profiles. Velopack builds the releases: a Setup.exe that updates itself,
    and a portable zip.

### 4. DotNetObd

- **Slug:** dotnetobd
- **Tagline:** Live OBD-II dashboard for my car
- **GitHub:** https://github.com/PeterKelemen2/DotNetObd
- **Stat:** 2 s → 200 ms / Fuel reads as you accelerate (the README's schedule: fuel data every
  2 s, moved to the 200 ms group for 3 s when RPM rises sharply)
- **Started:** Since Mar 2026
- **Description:**
  > A browser dashboard for live data from my car, read through an ELM327 adapter over
  > Bluetooth or serial. The adapter answers one request at a time, so a schedule decides
  > what to ask for and how often: RPM several times a second, coolant every few seconds. It
  > also works out fuel use while I drive.
- **Highlights:**
  - A Roslyn analyzer flags a broken poll schedule before it ever runs
  - The simulator runs the real schedule: no car needed to test
  - A slow browser tab gets the newest value, never a backlog
  - An edited poll schedule takes effect at once, with no restart
  - The link to the adapter reconnects on its own when it drops
- **Preview:** a scaled replica of the DotNetObd dashboard with its own words: the gauges'
  units (×1000 RPM, km/h, Coolant Temp °C, Intake Temp °C, MAF g/s, Throttle %), the Throttle %
  and Fuel Level % bars, and the data panel's "Connected" status and rows (Warp, Coolant,
  Intake Temp, RPM, Speed, Throttle, MAF, Engine Load, Fuel Level, PIDs in snapshot). It plays a simulated drive: idle, pull away
  through four gears, cruise, then brake back to idle. The RPM, speed, coolant, intake,
  MAF and throttle gauges, the throttle and fuel bars and the data panel follow the drive,
  and the starfield behind them warps with the speed. A neutral pulse emblem fades in on
  the RPM gauge above 4000 rpm. The loop takes 16 seconds.
- **Technologies:**
  - **.NET:** The core is a .NET 10 library whose only package is System.IO.Ports. It handles
    the ELM327 serial link, typed PIDs (RPM, speed, coolant, MAF, fuel use) and a schedule that groups PIDs by
    poll interval. A Roslyn analyzer warns when a schedule misses a PID that a calculated
    value needs.
  - **ASP.NET:** A minimal API serves the latest values over REST and a Server-Sent Events
    stream. A background service runs the poll loop and reconnects when the adapter drops.
    Razor pages edit the poll schedule. A simulator makes values on the same schedule for
    development.
  - **Vue:** The dashboard is Vue 3 with Vite. One composable follows the SSE stream and falls
    back to polling. The gauges are animated SVG, smoothed on each frame. A settings view picks
    the serial port and baud rate.

---

## Smaller projects

Shown under the project cards, as tags on a rail. Address: `#smaller`.

- **Heading:** Smaller projects (no intro line: the arrow on each tag says it links to GitHub)
- **Items:** Gameplay Time Tracker shows its downloads as a large figure under its name:
  "1,200+" and "downloads" (GitHub release downloads, 1,238 in December 2026). Each one also
  shows its latest release tag after the tech (the same GitHub
  release as on the project cards, as text only, since the whole item is a link).
  | Name | Text | Tech | Link |
  | --- | --- | --- | --- |
  | plasma-snow | A snowfall wallpaper for KDE Plasma 6. It draws in one GPU pass and stops when a window covers the desktop. | QML · GLSL | https://github.com/PeterKelemen2/plasma-snow |
  | Gameplay Time Tracker | My first serious project, from 2024: it tracks play time per game and backs up saves. | C# · WPF | https://github.com/PeterKelemen2/GameplayTimeTracker |

---

## Skills (`#skills`)

- **Title:** Tools I use
- **Groups:**
  - **Languages:** C#, Python, Go, TypeScript, JavaScript, SQL
  - **Backend:** ASP.NET, FastAPI, Go net/http, REST, WebSocket, Server-Sent Events
  - **Frontend and desktop:** Vue 3, Pinia, Tailwind CSS, PrimeVue, WPF, Tauri
  - **AI:** LangChain, LLM integration, Prompt engineering, MCP servers, Local LLMs
  - **Infrastructure and testing:** Docker, Linux, Google Cloud, GitHub Actions, Prometheus, Grafana, SQLite, pytest, Playwright, xUnit

---

## Contact (`#contact`)

- **Title:** Get in touch
- **Text:**
  > Email is the best way to reach me. My full work history is in my CV and on LinkedIn, and all
  > my public code is on GitHub.
- **Buttons** (the email tag on its own row, the other three under it):
  - peter.kelemen456@gmail.com → `mailto:peter.kelemen456@gmail.com`
  - CV (PDF) (with a document icon) → `/peter-kelemen-cv.pdf`, in a new tab
  - github.com/PeterKelemen2 → `https://github.com/PeterKelemen2`
  - LinkedIn → `https://www.linkedin.com/in/p%C3%A9ter-kelemen-b53167266/`
- **Footer:** Built with Vue, Vite and Tailwind CSS. (The last line of the contact plate, under a thin rule.)
