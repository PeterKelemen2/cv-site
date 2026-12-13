// Project data for the home view. CONTENT.md is the source of truth for every
// string here: change it first, then mirror the change in this file.
// The card's motion mockup (ProjectMock.vue) is picked by slug.

export const projects = [
  {
    name: 'Reframe',
    slug: 'reframe',
    tagline: 'Video converter for TV seasons and films',
    stat: { value: '1 episode', label: 'Sets up the whole season' },
    description:
      "I built Reframe to convert whole TV seasons for my media server. Set up one episode and apply it to the season, check the crop before you encode, and fix track names and languages in the same place. It uses HandBrake's presets and runs as a desktop app on Linux and Windows, or in Docker.",
    features: [
      'The CLI and UI share one queue, so the encode limit holds',
      'Own Matroska header writer, so MKVToolNix is not needed at run time',
      'Hung FFmpeg runs are killed with their process tree, freeing the queue',
      'A fake FFmpeg injects faults, so the error paths are tested too',
      'A choice of FFmpeg builds lets older NVIDIA cards keep GPU encoding',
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
    stat: { value: '270 → 14 MB', label: 'Image, Python to Go' },
    description:
      'A web app for my home network that downloads videos and playlists with yt-dlp. Paste a link, pick a quality, and the file comes to your browser or goes straight into the media library. I rewrote it from Python to Go to practise Go and cut its resource use: it now idles at about 20 MB of RAM.',
    features: [
      'yt-dlp updates are signature-checked, so a tampered build never runs',
      "yt-dlp runs behind a proxy, so links can't reach my home network",
      'A restart loses no jobs: the queue is a SQLite table',
      'Every change is audited; a test fails if an endpoint skips it',
      'Own ffmpeg build with networking removed, checked by 47 tests',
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
    tagline: 'Mod manager for six Need for Speed games',
    stat: { value: '1 deploy', label: 'For all 3 mod formats' },
    description:
      'A mod manager for the six Need for Speed games that EA Black Box made, from Underground to Undercover. Their mods come in three formats, and no manager handled all of them. Profiles keep the mods and their order, and Revert puts the game back to vanilla. It runs on Windows and under Wine.',
    features: [
      'Installs go to a staging copy: a failure never breaks the game',
      'Vanilla is a hash list, checked before each deploy for outside edits',
      'My fork of the modding library saves textures in 15 s, not 46',
      'Conflicts are checked per field, so two mods can share a file',
      "A mod script can't write outside the game; risky commands are refused",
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
    stat: { value: 'L/100 km', label: 'Fuel use, live from air flow' },
    description:
      'A browser dashboard for live data from my car, read through an ELM327 adapter over Bluetooth or serial. The adapter answers one request at a time, so a schedule decides what to ask for and how often: RPM several times a second, coolant every few seconds. It also works out fuel use while I drive.',
    features: [
      'A Roslyn analyzer flags a broken poll schedule before it ever runs',
      'When a value jumps, the PIDs tied to it are polled faster',
      'A slow browser tab gets the newest value, never a backlog',
      'Reflection adds each new PID to the API and the UI',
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
    name: 'Gameplay Time Tracker',
    text: 'A desktop app that tracks time per game. It launches games and backs up their saves to a remote machine.',
    tech: 'C# · WPF',
    githubUrl: 'https://github.com/PeterKelemen2/GameplayTimeTracker',
  },
]
