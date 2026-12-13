// Project data for the home view. CONTENT.md is the source of truth for every
// string here: change it first, then mirror the change in this file.
// The card's motion mockup (ProjectMock.vue) is picked by slug.

export const projects = [
  {
    name: 'Reframe',
    slug: 'reframe',
    tagline: 'Video converter for TV seasons and films',
    description:
      "A video converter built on HandBrake's workflow and presets, plus the things I kept missing in HandBrake. Set up one episode and apply it to the whole season, edit track metadata like in MKVToolNix, and check the crop before you encode. It runs as a desktop app on Linux and Windows, or as a Docker container on a home server.",
    features: [
      'A single scheduler owns the SQLite queue, shared with the CLI',
      'Own Matroska header writer, so MKVToolNix is not needed at run time',
      'Every FFmpeg run has a timeout, a cancel and a process-tree kill',
      'About 8,500 Python tests, and a fake FFmpeg that injects faults',
      '128 decision records: a change of plan is written down first',
    ],
    githubUrl: 'https://github.com/PeterKelemen2/reframe',
    technologies: [
      {
        name: 'Python',
        techDescription:
          'The core and the server are Python 3.14. The core reads the source files, plans each job and builds the FFmpeg command. The server is FastAPI, with a WebSocket for queue progress. The reframe command line uses the same core.',
      },
      {
        name: 'Vue',
        techDescription:
          'The UI is Vue 3 with TypeScript, Pinia and PrimeVue. The same build runs in the browser and in the desktop app. Playwright runs every flow in Chromium, Firefox and WebKit, with accessibility checks.',
      },
      {
        name: 'Tauri',
        techDescription:
          'The desktop app is a Tauri 2 shell around the web UI, with the Python server as a sidecar. It adds native file dialogs, drag and drop, a tray icon, notifications and an updater. Builds: AppImage, deb and rpm for Linux, MSI and NSIS installers for Windows.',
      },
      {
        name: 'Docker',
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
      'A web front end for yt-dlp on my home network. Paste a link, pick a quality, and the file downloads to your browser or goes into a folder of the media library. I rewrote it from Python to Go: the image download went from 270 MB to 14 MB, and the idle server uses about 20 MB of RAM.',
    features: [
      'yt-dlp updates pass an OpenPGP signature check in my own verifier',
      'Every yt-dlp run goes through a proxy that blocks private addresses',
      'The SQLite table is the job queue; cancel kills the process group',
      'A test fails if any write endpoint skips the audit log',
      'Its own static ffmpeg, which 47 test cases check during the build',
    ],
    githubUrl: 'https://github.com/PeterKelemen2/VortexDL',
    technologies: [
      {
        name: 'Go',
        techDescription:
          'The server is one Go binary: the HTTP API, sessions with argon2id password hashes, the job workers that run yt-dlp, and the yt-dlp version manager. It replaced a FastAPI, nginx and supervisord stack. The database migrates in place, so an old Python install upgrades with its data.',
      },
      {
        name: 'Vue',
        techDescription:
          'The frontend is Vue 3 and Tailwind CSS 4, built with Vite and embedded in the Go binary. Vue is its only runtime package: the router and the stores are local code. It follows jobs over Server-Sent Events and loads no remote images: the server re-encodes the thumbnails.',
      },
      {
        name: 'Docker',
        techDescription:
          'The image starts from scratch, with a static ffmpeg that I build for it with networking compiled out. It runs read-only, as a non-root user, with all capabilities dropped. The download is 14 MB, down from 270 MB for the Python image.',
      },
    ],
  },
  {
    name: 'BlackBox Mod Manager',
    slug: 'bmm',
    tagline: 'Need for Speed mod manager, Black Box era',
    description:
      'A mod manager for the six Need for Speed games that EA Black Box made, from Underground to Undercover. Their mods come in three formats, and no manager handled all of them. A profile holds the mods, their order and options, and Revert puts the game back to vanilla. It runs on Windows and under Wine on Linux.',
    features: [
      'A hard-linked staging copy is verified, then swapped in by two renames',
      'Vanilla state is an XxHash128 manifest, checked before each deploy',
      'My Nikki fork saves textures in parallel: 46 seconds down to 15',
      'Conflicts are found per field, not per file, and load order decides',
      'All 48 script commands are classified, and unsafe ones are refused',
    ],
    githubUrl: 'https://github.com/PeterKelemen2/BlackBoxModManager',
    technologies: [
      {
        name: '.NET',
        techDescription:
          "The core is a .NET 10 library: game detection, the vanilla record, the staging copy and the three install engines. Binary mods run through Nikki and Endscript, which I forked and moved to current .NET. A second route runs the user's own Binary 2.8.3 instead.",
      },
      {
        name: 'WPF',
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
      'Reads live data from my car through an ELM327 adapter, over Bluetooth or serial, and shows it on a dashboard in the browser. A .NET library talks to the adapter, an ASP.NET API streams the values, and a Vue app draws the gauges. It also works out fuel use in L/h and L/100 km.',
    features: [
      'A Roslyn analyzer flags a broken poll schedule as you type',
      'Triggers move PIDs to the fast poll rate when a value jumps',
      'SSE with a one-slot channel per client, so slow clients never lag',
      'A new PID shows up in the API and UI through reflection',
      'The simulator runs the real schedule: no car needed to test',
    ],
    githubUrl: 'https://github.com/PeterKelemen2/DotNetObd',
    technologies: [
      {
        name: '.NET',
        techDescription:
          'The core is a .NET 10 library whose only package is System.IO.Ports. It handles the ELM327 serial link, typed PIDs (RPM, speed, coolant, MAF, fuel use) and a schedule that groups PIDs by poll interval. A Roslyn analyzer warns when a schedule misses a PID that a calculated value needs.',
      },
      {
        name: 'ASP.NET',
        techDescription:
          'A minimal API serves the latest values over REST and a Server-Sent Events stream. A background service runs the poll loop and reconnects when the adapter drops. Razor pages edit the poll schedule. A simulator makes values on the same schedule for development.',
      },
      {
        name: 'Vue',
        techDescription:
          'The dashboard is Vue 3 with Vite. One composable follows the SSE stream and falls back to polling. The gauges are animated SVG, smoothed on each frame. A settings view picks the serial port and baud rate.',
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
