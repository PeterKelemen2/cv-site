// Project data for the home view. CONTENT.md is the source of truth for every
// string here: change it first, then mirror the change in this file.
// cardColors and tech colors are styling (conic-gradient border stops) and are not in CONTENT.md.
// widget: 'progress' | 'gauge' | undefined (the animated preview box on the card).

export const projects = [
  {
    name: 'Reframe',
    slug: 'reframe',
    tagline: 'Video converter for TV seasons and films',
    description:
      "A video converter built on HandBrake's workflow and presets, plus the things I kept missing in HandBrake. Set up one episode and apply it to the whole season, edit track metadata like in MKVToolNix, and check the crop before you encode. It runs as a desktop app on Linux and Windows, or as a Docker container on a home server.",
    features: [
      'Season mode: set up one episode, then apply it to every matching file with track rules',
      'Track details before you click: codec names like "TrueHD Atmos", bitrates, commentary and SDH roles, HDR and Dolby Vision',
      'Track names and flags as in MKVToolNix, and remux-only jobs that skip the re-encode',
      'Crop preview with an edge magnifier and a check across many frames',
      'x264, x265, SVT-AV1, NVENC, QSV, AMF and VAAPI, with the FFmpeg command always visible',
      'A queue that survives restarts and is shared with the reframe command line',
    ],
    githubUrl: 'https://github.com/PeterKelemen2/reframe',
    cardColors: ['#14b8a6', '#3b82f6', '#a855f7'],
    architecture: 'Vue → FastAPI + WebSocket → Python core → FFmpeg, in Tauri or Docker',
    stats: [
      { label: 'version', value: 'v0.10.0' },
      { label: 'tests', value: '3,400+' },
      { label: 'runs on', value: 'Desktop · Docker' },
      { label: 'license', value: 'GPLv3' },
    ],
    technologies: [
      {
        name: 'Python',
        colors: ['#3672a4', '#ffd248'],
        techDescription:
          'The core and the server are Python 3.13. The core reads the source files, plans each job and builds the FFmpeg command. The server is FastAPI, with a WebSocket for queue progress. The reframe command line uses the same core.',
      },
      {
        name: 'Vue',
        colors: ['#41b883', '#35495e'],
        techDescription:
          'The UI is Vue 3 with TypeScript, Pinia and PrimeVue. The same build runs in the browser and in the desktop app. Playwright runs every flow in Chromium, Firefox and WebKit, with accessibility checks.',
      },
      {
        name: 'Tauri',
        colors: ['#24c8db', '#ffc131'],
        techDescription:
          'The desktop app is a Tauri 2 shell around the web UI, with the Python server as a sidecar. It adds native file dialogs, drag and drop, a tray icon, notifications and an updater. Builds: AppImage, deb and rpm for Linux, MSI and NSIS installers for Windows.',
      },
      {
        name: 'Docker',
        colors: ['#1d63ed', '#2496ed'],
        techDescription:
          'The Docker image runs the server on a NAS or home server, for amd64 and arm64. A second compose file sets it up for NVIDIA cards. FFmpeg is not in the image: the first start downloads a build you pick.',
      },
    ],
  },
  {
    name: 'VortexDL',
    slug: 'vortexdl',
    tagline: 'Self-hosted front end for yt-dlp',
    description:
      'A web front end for yt-dlp on my home network. Paste a link, pick a quality, and the file downloads to your browser or goes into a folder of the media library. It just got a rewrite from Python to Go: the Docker image is about 25 times smaller, and the server uses about 8 MB of RAM when idle.',
    features: [
      'One Go binary with the Vue frontend inside it, and one SQLite file',
      'Video or audio, any quality and container, single videos or whole playlists',
      'Live job progress over Server-Sent Events',
      'Installs and updates yt-dlp itself, and checks each release against its signed checksums',
      'Accounts for a small group: the admin adds users, everyone sees their sessions, admins get an audit log',
    ],
    githubUrl: 'https://github.com/PeterKelemen2/VortexDL',
    cardColors: ['#3b82f6', '#a855f7', '#ec4899', '#f97316'],
    widget: 'progress',
    architecture: 'Vue (embedded) → Go server → job workers → yt-dlp + ffmpeg, SQLite',
    stats: [
      { label: 'image', value: '48 MB' },
      { label: 'idle RAM', value: '~8 MB' },
      { label: 'realtime', value: 'SSE' },
      { label: 'stack', value: 'Go · Vue' },
    ],
    technologies: [
      {
        name: 'Go',
        colors: ['#00add8', '#5dc9e2'],
        techDescription:
          'The server is one Go binary: the HTTP API, sessions with argon2id password hashes, the job workers that run yt-dlp, and the yt-dlp version manager. It replaced a FastAPI, nginx and supervisord stack. The database migrates in place, so an old Python install upgrades with its data.',
      },
      {
        name: 'Vue',
        colors: ['#41b883', '#35495e'],
        techDescription:
          'The frontend is Vue 3 with Pinia and Tailwind CSS 4, built with Vite and embedded in the Go binary. It follows jobs over a Server-Sent Events stream. It loads no remote images: the server re-encodes the thumbnails and serves them itself.',
      },
      {
        name: 'Docker',
        colors: ['#1d63ed', '#2496ed'],
        techDescription:
          'The image is distroless, with a small static ffmpeg that I build for it. It runs read-only, as a non-root user, with all capabilities dropped. 48 MB, about 25 times smaller than the Python image.',
      },
    ],
  },
  {
    name: 'BlackBox Mod Manager',
    slug: 'bmm',
    tagline: 'Mod manager for the Black Box era Need for Speed games',
    description:
      'A mod manager for the six Need for Speed games that EA Black Box made, from Underground to Undercover. Their mods come in three formats, and no manager handled all of them. bmm installs mods into a staging copy of the game, verifies it, and only then swaps it into place. A failed install never touches the game.',
    features: [
      'Loose files, ASI plugins and Binary mods in one load order',
      'Profiles hold the mods, the load order and every option, so a deploy asks no questions',
      'Staged deploy with verification, and one click back to the vanilla game',
      'Edits the game files in-process with my forks of the Nikki and Endscript libraries',
      'Windows installer that updates itself, and it runs under Wine on Linux',
    ],
    githubUrl: 'https://github.com/PeterKelemen2/BlackBoxModManager',
    cardColors: ['#f59e0b', '#ef4444', '#a855f7'],
    architecture: 'profile → engines (loose · ASI · Binary) → staging copy → verify → swap',
    stats: [
      { label: 'games', value: '6' },
      { label: 'tests', value: '400+' },
      { label: 'runtime', value: '.NET 10' },
      { label: 'license', value: 'MIT' },
    ],
    technologies: [
      {
        name: '.NET',
        colors: ['#512bd4', '#9b4dca'],
        techDescription:
          "The core is a .NET 10 library: game detection, the vanilla record, the staging copy and the three install engines. Binary mods run through Nikki and Endscript, which I forked and moved to current .NET. A second route runs the user's own Binary 2.8.3 instead.",
      },
      {
        name: 'WPF',
        colors: ['#512bd4', '#1ba1e2'],
        techDescription:
          'The UI is WPF with the MVVM Toolkit: the mod list, the load order, the options of each mod and the profiles. Velopack builds the releases: a Setup.exe that updates itself, and a portable zip.',
      },
    ],
  },
  {
    name: 'DotNetObd',
    slug: 'dotnetobd',
    tagline: 'Live OBD-II dashboard for my car',
    description:
      'Reads live data from my car through an ELM327 adapter and shows it on a dashboard in the browser. A .NET library talks to the adapter, an ASP.NET API streams the values, and a Vue app draws the gauges.',
    features: [
      'Core library for ELM327 PID queries, with no dependencies',
      'Poll groups by interval, and triggers that poll faster when a value jumps',
      'A Roslyn analyzer that checks the poll schedule at compile time',
      'REST and Server-Sent Events API with a background polling service',
      'Simulation mode, so I can work on it without the car',
    ],
    githubUrl: 'https://github.com/PeterKelemen2/DotNetObd',
    cardColors: ['#512bd4', '#7b2fbe', '#1ba1e2'],
    widget: 'gauge',
    architecture: 'Vue ↔ ASP.NET API ↔ core library ↔ ELM327 ↔ ECU',
    stats: [
      { label: 'core', value: '0 deps' },
      { label: 'stream', value: 'SSE' },
      { label: 'analyzer', value: 'Roslyn' },
      { label: 'stack', value: '.NET · Vue' },
    ],
    technologies: [
      {
        name: '.NET',
        colors: ['#512bd4', '#9b4dca'],
        techDescription:
          'The core is a .NET 10 library with no dependencies. It handles the ELM327 serial link, typed PIDs (RPM, speed, coolant, MAF, fuel use) and a schedule that groups PIDs by poll interval. A Roslyn analyzer warns when a schedule misses a PID that a calculated value needs.',
      },
      {
        name: 'ASP.NET',
        colors: ['#512bd4', '#1ba1e2'],
        techDescription:
          'A minimal API serves the latest values over REST and a Server-Sent Events stream. A background service runs the poll loop and reconnects when the adapter drops. A simulator replays recorded data for development.',
      },
      {
        name: 'Vue',
        colors: ['#41b883', '#35495e'],
        techDescription:
          'The dashboard is Vue 3 with Vite. One composable follows the SSE stream, and the gauges are animated SVG. Other views edit the poll schedule and the serial port settings.',
      },
    ],
  },
]

export const otherProjects = [
  {
    name: 'plasma-snow',
    text: 'A snowfall wallpaper for KDE Plasma 6. It draws in one GPU pass and stops when a window covers the desktop.',
    tech: 'QML · GLSL',
    githubUrl: 'https://github.com/PeterKelemen2/plasma-snow',
  },
  {
    name: 'Excavator',
    text: 'A Minecraft server plugin with tools that mine 2×2, 3×3 or 5×5 areas and keep vanilla enchantments.',
    tech: 'Java · Paper',
    githubUrl: 'https://github.com/PeterKelemen2/ExcavatorPlugin',
  },
  {
    name: 'FarmAssist',
    text: 'A Minecraft server plugin that replants crops after you harvest them.',
    tech: 'Java · Paper',
    githubUrl: 'https://github.com/PeterKelemen2/FarmAssistPlugin',
  },
]
