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
- **Open Graph image:** `/og-image.png` (1200 × 630, the "petidev" logo with a gauge and a code window)
- **Favicon:** `/favicon.svg`, `/favicon-32x32.png`

---

## Navbar

- **Links:** Home (`#home`), Projects (`#projects`), Skills (`#skills`), Contact (`#contact`)
- **Button:** Email me → `mailto:peter.kelemen456@gmail.com`

---

## Hero (`#home`)

- **Heading:** Hi, I'm **Péter Kelemen**
- **Typed line:** "I build" followed by these phrases, in a loop:
  1. desktop apps
  2. self-hosted tools
  3. web apps
  4. mod tools for old games
  5. car dashboards
- **Intro:**
  > I'm a software developer. Most of what I build starts as a tool I want for myself: a
  > video converter for my media server, a downloader for my home network, a mod manager for
  > the racing games I grew up with. I work mostly in C#, Python, Go and Vue.
- **Location line:** Available remotely
- **Buttons:**
  - Email me → `mailto:peter.kelemen456@gmail.com`
  - GitHub → `https://github.com/PeterKelemen2`
  - See projects ↓ → scrolls to `#projects`
- **Side card:** kicker "// dotnetobd", badge "● demo", an RPM gauge (max 8000) that moves on
  its own

---

## Projects (`#projects`)

- **Kicker:** work
- **Title:** Projects

Each project card shows, in order: the path label (`~/projects/<slug>`), the name, the
tagline and a GitHub link. Under them are two columns: an animated mockup of the project's
UI (two thirds of the width) and, next to it, the highlights (under "// highlights") and the
technologies (under "// built with"). The mockup is on the left on the 1st and 3rd card and
on the right on the 2nd and 4th. A click on a technology shows its text (labelled
"// role in project") under the columns. Under both columns: the description, the
architecture line (shown after a `$` prompt) and four stats.

### 1. Reframe

- **Slug:** reframe
- **Tagline:** Video converter for TV seasons and films
- **GitHub:** https://github.com/PeterKelemen2/reframe
- **Architecture:** Vue → FastAPI + WebSocket → Python core → FFmpeg, in Tauri or Docker
- **Description:**
  > A video converter built on HandBrake's workflow and presets, plus the things I kept
  > missing in HandBrake. Set up one episode and apply it to the whole season, edit track
  > metadata like in MKVToolNix, and check the crop before you encode. It runs as a desktop
  > app on Linux and Windows, or as a Docker container on a home server.
- **Highlights:**
  - Season mode: set up one episode, then apply it to every matching file with track rules
  - Track details before you click: codec names like "TrueHD Atmos", bitrates, commentary and SDH roles, HDR and Dolby Vision
  - Track names and flags as in MKVToolNix, and remux-only jobs that skip the re-encode
  - Crop preview with an edge magnifier and a check across many frames
  - x264, x265, SVT-AV1, NVENC, QSV, AMF and VAAPI, with the FFmpeg command always visible
  - A queue that survives restarts and is shared with the `reframe` command line
- **Preview:** a scaled replica of the Reframe workspace in its dark theme, with skeleton
  bars in place of words. A pointer opens Dimensions and picks automatic crop (the crop lines
  snap to the letterbox), adds the season to the queue (each episode gets a queued mark and
  the Queue badge counts to 12), then opens the queue and starts it. The programme playhead
  sweeps the coloured lanes the whole time. The loop takes 16 seconds.
- **Stats:**
  | Label | Value |
  | --- | --- |
  | version | v0.10.0 |
  | tests | 3,400+ |
  | runs on | Desktop · Docker |
  | license | GPLv3 |
- **Technologies:**
  - **Python:** The core and the server are Python 3.13. The core reads the source files,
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
- **Architecture:** Vue (embedded) → Go server → job workers → yt-dlp + ffmpeg, SQLite
- **Description:**
  > A web front end for yt-dlp on my home network. Paste a link, pick a quality, and the file
  > downloads to your browser or goes into a folder of the media library. It just got a
  > rewrite from Python to Go: the Docker image is about 25 times smaller, and the server uses
  > about 8 MB of RAM when idle.
- **Highlights:**
  - One Go binary with the Vue frontend inside it, and one SQLite file
  - Video or audio, any quality and container, single videos or whole playlists
  - Live job progress over Server-Sent Events
  - Installs and updates yt-dlp itself, and checks each release against its signed checksums
  - Accounts for a small group: the admin adds users, everyone sees their sessions, admins get an audit log
- **Preview:** a scaled replica of the VortexDL download page in its dark theme, with
  skeleton bars in place of words. A pointer pastes a link, picks 1080p and starts the
  download. The new job slides into "Your downloads", gets its thumbnail and colour wash,
  and fills up (the wash is lit up to the progress) until it is ready. Then the pointer
  clicks Save file and a toast confirms it. Under it, a playlist keeps downloading, next to
  a job saved to a server folder and a failed one. The loop takes 14.5 seconds.
- **Stats:**
  | Label | Value |
  | --- | --- |
  | image | 48 MB |
  | idle RAM | ~8 MB |
  | realtime | SSE |
  | stack | Go · Vue |
- **Technologies:**
  - **Go:** The server is one Go binary: the HTTP API, sessions with argon2id password
    hashes, the job workers that run yt-dlp, and the yt-dlp version manager. It replaced a
    FastAPI, nginx and supervisord stack. The database migrates in place, so an old Python
    install upgrades with its data.
  - **Vue:** The frontend is Vue 3 with Pinia and Tailwind CSS 4, built with Vite and embedded
    in the Go binary. It follows jobs over a Server-Sent Events stream. It loads no remote
    images: the server re-encodes the thumbnails and serves them itself.
  - **Docker:** The image is distroless, with a small static ffmpeg that I build for it. It
    runs read-only, as a non-root user, with all capabilities dropped. 48 MB, about 25 times
    smaller than the Python image.

### 3. BlackBox Mod Manager

- **Slug:** bmm
- **Tagline:** Mod manager for the Black Box era Need for Speed games
- **GitHub:** https://github.com/PeterKelemen2/BlackBoxModManager
- **Architecture:** profile → engines (loose · ASI · Binary) → staging copy → verify → swap
- **Description:**
  > A mod manager for the six Need for Speed games that EA Black Box made, from Underground to
  > Undercover. Their mods come in three formats, and no manager handled all of them. bmm
  > installs mods into a staging copy of the game, verifies it, and only then swaps it into
  > place. A failed install never touches the game.
- **Highlights:**
  - Loose files, ASI plugins and Binary mods in one load order
  - Profiles hold the mods, the load order and every option, so a deploy asks no questions
  - Staged deploy with verification, and one click back to the vanilla game
  - Edits the game files in-process with my forks of the Nikki and Endscript libraries
  - Windows installer that updates itself, and it runs under Wine on Linux
- **Preview:** a scaled replica of the BlackBox Mod Manager window in its dark theme, with
  skeleton bars in place of words and Most Wanted's colours glowing from the top-left
  corner. A pointer drags a Binary mod up the load order (the row it leaves becomes a
  dashed slot and a copy follows the pointer), switches a mod off, opens the Log tab and
  clicks Deploy. While the deploy runs, a Cancel button shows, Deploy spins and the log
  fills; when it ends, the amber "not deployed yet" note goes away. The loop takes 16
  seconds.
- **Stats:**
  | Label | Value |
  | --- | --- |
  | games | 6 |
  | tests | 400+ |
  | runtime | .NET 10 |
  | license | MIT |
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
- **Architecture:** Vue ↔ ASP.NET API ↔ core library ↔ ELM327 ↔ ECU
- **Description:**
  > Reads live data from my car through an ELM327 adapter and shows it on a dashboard in the
  > browser. A .NET library talks to the adapter, an ASP.NET API streams the values, and a
  > Vue app draws the gauges.
- **Highlights:**
  - Core library for ELM327 PID queries, with no dependencies
  - Poll groups by interval, and triggers that poll faster when a value jumps
  - A Roslyn analyzer that checks the poll schedule at compile time
  - REST and Server-Sent Events API with a background polling service
  - Simulation mode, so I can work on it without the car
- **Preview:** a scaled replica of the DotNetObd dashboard, with skeleton bars in place of
  labels (the gauges keep their numbers). It plays a simulated drive: idle, pull away
  through four gears, cruise, then brake back to idle. The RPM, speed, coolant, intake,
  MAF and throttle gauges, the throttle and fuel bars and the data panel follow the drive,
  and the starfield behind them warps with the speed. A neutral pulse emblem fades in on
  the RPM gauge above 4000 rpm. The loop takes 16 seconds.
- **Stats:**
  | Label | Value |
  | --- | --- |
  | core | 0 deps |
  | stream | SSE |
  | analyzer | Roslyn |
  | stack | .NET · Vue |
- **Technologies:**
  - **.NET:** The core is a .NET 10 library with no dependencies. It handles the ELM327 serial
    link, typed PIDs (RPM, speed, coolant, MAF, fuel use) and a schedule that groups PIDs by
    poll interval. A Roslyn analyzer warns when a schedule misses a PID that a calculated
    value needs.
  - **ASP.NET:** A minimal API serves the latest values over REST and a Server-Sent Events
    stream. A background service runs the poll loop and reconnects when the adapter drops.
    A simulator replays recorded data for development.
  - **Vue:** The dashboard is Vue 3 with Vite. One composable follows the SSE stream, and the
    gauges are animated SVG. Other views edit the poll schedule and the serial port settings.

---

## Smaller projects

Shown under the project cards, as a short list.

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

- **Kicker:** stack
- **Title:** Tools I use
- **Groups:**
  - **Languages:** C#, Python, Go, TypeScript, JavaScript, Java, SQL
  - **Backend:** ASP.NET, FastAPI, Go net/http, REST, WebSocket, Server-Sent Events
  - **Frontend and desktop:** Vue 3, Pinia, Tailwind CSS, PrimeVue, WPF, Tauri
  - **Infrastructure and testing:** Docker, Linux, SQLite, GitHub Actions, pytest, Playwright, xUnit

---

## Contact (`#contact`)

- **Kicker:** contact
- **Title:** Get in touch
- **Text:**
  > Email is the best way to reach me. All my public code is on GitHub, including the
  > projects that are not on this page.
- **Buttons:**
  - peter.kelemen456@gmail.com → `mailto:peter.kelemen456@gmail.com`
  - github.com/PeterKelemen2 → `https://github.com/PeterKelemen2`
- **Footer:** Built with Vue, Vite and Tailwind CSS.
