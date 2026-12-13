# Site content

This file is the ground truth for every piece of text on petidev.hu. It lists the text in the
order the page shows it, with every link and label. The page can be rebuilt from this file
and the components in `src/`.

What this file does **not** hold: colors, layout, animation and other styling. Those stay in
the code.

Where each section lives in the code:

| Section | Code |
| --- | --- |
| Page meta | `index.html` |
| Navbar, hero, section headings, skills, contact, footer | `src/data/site.js` |
| Projects and smaller projects | `src/data/projects.js` |

Writing rules for this site:

- First person, plain words, short sentences.
- Say what the thing does and why it exists. Use real numbers from the project, never
  invented ones.
- No filler words such as "seamless", "robust", "passionate" or "cutting-edge".
- Few em dashes. Use a period or a colon instead.

---

## Page meta (`index.html`)

- **Title:** Péter Kelemen | petidev
- **Description:** Péter Kelemen's projects: Reframe, VortexDL, BlackBox Mod Manager and DotNetObd.
- **Open Graph / Twitter title:** same as the title
- **Open Graph / Twitter description:** same as the description
- **Open Graph image:** `/og-image.png` (1200 × 630: PÉTER KELEMEN, a "Software developer" plate and "petidev.hu", beside the four project thumbnails numbered 01–04 with their names)
- **Favicon:** `/favicon.svg`, `/favicon-32x32.png`

---

## Navbar

- **Wordmark:** petidev → scrolls to `#home`
- **Links:** Home (`#home`), Projects (`#projects`), Skills (`#skills`), Contact (`#contact`)
- **Button:** Email me → `mailto:peter.kelemen456@gmail.com`
- On phones the links are hidden; the wordmark and the button stay.

---

## Hero (`#home`)

- **Heading:** Péter Kelemen
- **Role line:** I build desktop apps, self-hosted tools, web apps, mod tools for old games and
  car dashboards.
- **Intro:**
  > I'm a software developer. Most of what I build starts as a tool I want for myself: a
  > video converter for my media server, a downloader for my home network, a mod manager for
  > the racing games I grew up with. I work mostly in C#, Python, Go and Vue.
- **Location line:** Available remotely
- **Buttons:**
  - Email me → `mailto:peter.kelemen456@gmail.com`
  - GitHub → `https://github.com/PeterKelemen2`
  - See projects (with a down arrow icon) → scrolls to `#projects`
- **The board:** the four projects hang beside the text as still previews of their UI, each
  with its number and name (01 Reframe, 02 VortexDL, 03 BlackBox Mod Manager, 04 DotNetObd).
  A preview plays while it is hovered or focused. The number and name link to the card
  (`#reframe`, `#vortexdl`, `#bmm`, `#dotnetobd`).
  - **Preview button:** a click on a preview opens the large preview. Hover and focus show an
    enlarge icon. Screen reader label: "Enlarge preview: <project name>".
- **Large preview:** a dialog at nearly the size of the window. It shows the project's
  number, name and tagline, the mockup at full size (it plays from the start, with the same
  play/pause button as the cards) and two buttons:
  - See the project (with a down arrow icon) → closes the dialog and scrolls to `#<slug>`
  - Close (an X icon; Esc and a click outside also close it)
- **Rail:** "Smaller projects", then the three names (plasma-snow, Excavator, FarmAssist).
  Each one links to the smaller projects list (`#smaller`).

---

## Projects (`#projects`)

- **Title:** Projects

Each project card has the address `#<slug>` and shows, in order: its number (01–04), the
name, the tagline and a GitHub link. Under them are two columns: an animated mockup of the
project's UI (two thirds of the width) and, next to it, the highlights (under "Highlights")
and the technologies (under "Built with"). The mockup is on the left on the 1st and 3rd card
and on the right on the 2nd and 4th. A click on a technology shows its text (labelled
"Role in project") under the columns. Under both columns: the description.

The mockup plays while it is on screen. A button at the right of its title bar pauses and
plays it (an icon; screen reader label "Pause preview: <project name>" or "Play preview:
<project name>"). Under reduced motion the mockup starts paused on a still frame. A click on
the mockup opens the same large preview as the hero board, with the same enlarge icon and
label ("Enlarge preview: <project name>").

### 1. Reframe

- **Slug:** reframe
- **Tagline:** Video converter for TV seasons and films
- **GitHub:** https://github.com/PeterKelemen2/reframe
- **Description:**
  > A video converter built on HandBrake's workflow and presets, plus the things I kept
  > missing in HandBrake. Set up one episode and apply it to the whole season, edit track
  > metadata like in MKVToolNix, and check the crop before you encode. It runs as a desktop
  > app on Linux and Windows, or as a Docker container on a home server.
- **Highlights:**
  - A single scheduler owns the SQLite queue, shared with the CLI
  - Own Matroska header writer, so MKVToolNix is not needed at run time
  - Every FFmpeg run has a timeout, a cancel and a process-tree kill
  - About 8,500 Python tests, and a fake FFmpeg that injects faults
  - 128 decision records: a change of plan is written down first
- **Preview:** a scaled replica of the Reframe workspace in its dark theme, with skeleton
  bars in place of words. A pointer opens Dimensions and picks automatic crop (the crop lines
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
- **Description:**
  > A web front end for yt-dlp on my home network. Paste a link, pick a quality, and the file
  > downloads to your browser or goes into a folder of the media library. I rewrote it from
  > Python to Go: the image download went from 270 MB to 14 MB, and the idle server uses about
  > 20 MB of RAM.
- **Highlights:**
  - yt-dlp updates pass an OpenPGP signature check in my own verifier
  - Every yt-dlp run goes through a proxy that blocks private addresses
  - The SQLite table is the job queue; cancel kills the process group
  - A test fails if any write endpoint skips the audit log
  - Its own static ffmpeg, which 47 test cases check during the build
- **Preview:** a scaled replica of the VortexDL download page in its dark theme, with
  skeleton bars in place of words. A pointer pastes a link, picks 1080p and starts the
  download. The new job slides into "Your downloads", gets its thumbnail and colour wash,
  and fills up (the wash is lit up to the progress) until it is ready. Then the pointer
  clicks Save file and a toast confirms it. Under it, a playlist keeps downloading, next to
  a job saved to a server folder and a failed one. The loop takes 14.5 seconds.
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
- **Tagline:** Need for Speed mod manager, Black Box era
- **GitHub:** https://github.com/PeterKelemen2/BlackBoxModManager
- **Description:**
  > A mod manager for the six Need for Speed games that EA Black Box made, from Underground to
  > Undercover. Their mods come in three formats, and no manager handled all of them. A
  > profile holds the mods, their order and options, and Revert puts the game back to
  > vanilla. It runs on Windows and under Wine on Linux.
- **Highlights:**
  - A hard-linked staging copy is verified, then swapped in by two renames
  - Vanilla state is an XxHash128 manifest, checked before each deploy
  - My Nikki fork saves textures in parallel: 46 seconds down to 15
  - Conflicts are found per field, not per file, and load order decides
  - All 48 script commands are classified, and unsafe ones are refused
- **Preview:** a scaled replica of the BlackBox Mod Manager window in its dark theme, with
  skeleton bars in place of words and Most Wanted's colours glowing from the top-left
  corner. A pointer drags a Binary mod up the load order (the row it leaves becomes a
  dashed slot and a copy follows the pointer), switches a mod off, opens the Log tab and
  clicks Deploy. While the deploy runs, a Cancel button shows, Deploy spins and the log
  fills; when it ends, the amber "not deployed yet" note goes away. The loop takes 16
  seconds.
- **Technologies:**
  - **.NET:** The core is a .NET 10 library: game detection, the vanilla record, the staging
    copy and the three install engines. Binary mods run through Nikki and Endscript, which I
    forked and moved to current .NET. A second route runs the user's own Binary 2.8.3 instead.
  - **WPF:** The UI is WPF with the MVVM Toolkit: the mod list, the load order, the options of
    each mod and the profiles. Velopack builds the releases: a Setup.exe that updates itself,
    and a portable zip.

### 4. DotNetObd

- **Slug:** dotnetobd
- **Tagline:** Live OBD-II dashboard for my car
- **GitHub:** https://github.com/PeterKelemen2/DotNetObd
- **Description:**
  > Reads live data from my car through an ELM327 adapter, over Bluetooth or serial, and
  > shows it on a dashboard in the browser. A .NET library talks to the adapter, an ASP.NET
  > API streams the values, and a Vue app draws the gauges. It also works out fuel use in
  > L/h and L/100 km.
- **Highlights:**
  - A Roslyn analyzer flags a broken poll schedule as you type
  - Triggers move PIDs to the fast poll rate when a value jumps
  - SSE with a one-slot channel per client, so slow clients never lag
  - A new PID shows up in the API and UI through reflection
  - The simulator runs the real schedule: no car needed to test
- **Preview:** a scaled replica of the DotNetObd dashboard, with skeleton bars in place of
  labels (the gauges keep their numbers). It plays a simulated drive: idle, pull away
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

- **Heading:** Smaller projects
- **Intro:** Weekend projects. The code is on GitHub.
- **Items:**
  | Name | Text | Tech | Link |
  | --- | --- | --- | --- |
  | plasma-snow | A snowfall wallpaper for KDE Plasma 6. It draws in one GPU pass and stops when a window covers the desktop. | QML · GLSL | https://github.com/PeterKelemen2/plasma-snow |
  | Excavator | A Minecraft server plugin with tools that mine 2×2, 3×3 or 5×5 areas and keep vanilla enchantments. | Java · Paper | https://github.com/PeterKelemen2/ExcavatorPlugin |
  | FarmAssist | A Minecraft server plugin that replants crops after you harvest them. | Java · Paper | https://github.com/PeterKelemen2/FarmAssistPlugin |

---

## Skills (`#skills`)

- **Title:** Tools I use
- **Groups:**
  - **Languages:** C#, Python, Go, TypeScript, JavaScript, Java, SQL
  - **Backend:** ASP.NET, FastAPI, Go net/http, REST, WebSocket, Server-Sent Events
  - **Frontend and desktop:** Vue 3, Pinia, Tailwind CSS, PrimeVue, WPF, Tauri
  - **Infrastructure and testing:** Docker, Linux, SQLite, GitHub Actions, pytest, Playwright, xUnit

---

## Contact (`#contact`)

- **Title:** Get in touch
- **Text:**
  > Email is the best way to reach me. All my public code is on GitHub, including the
  > projects that are not on this page.
- **Buttons:**
  - peter.kelemen456@gmail.com → `mailto:peter.kelemen456@gmail.com`
  - github.com/PeterKelemen2 → `https://github.com/PeterKelemen2`
- **Footer:** Built with Vue, Vite and Tailwind CSS.
