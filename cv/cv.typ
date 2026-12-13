// Péter Kelemen's CV. The site serves the compiled PDF from public/:
// rebuild it with `npm run cv` after a change, and commit both files.
// Project facts and numbers match CONTENT.md and the project repos.
// This repo is public: no phone number here.

#import "@preview/basic-resume:0.2.9": *

#let name = "Péter Kelemen"

#show: resume.with(
  author: name,
  accent-color: "#26428b",
  font: "Libertinus Serif",
  font-size: 10pt,
  paper: "a4",
  author-position: left,
  personal-info-position: left,
)

// The contact line, written here rather than through the template, so a link can show a short
// text: the template prints each URL as its own label, and the LinkedIn one is too long.
#v(-0.85em)
#(
  (
    [Debrecen, Hungary],
    link("mailto:peter.kelemen456@gmail.com")[peter.kelemen456\@gmail.com],
    link("https://petidev.hu")[petidev.hu],
    link("https://github.com/PeterKelemen2")[github.com/PeterKelemen2],
    link("https://www.linkedin.com/in/p%C3%A9ter-kelemen-b53167266/")[LinkedIn],
  ).join("  |  ")
)

/*
* Formatting functions of the template:
* #edu(dates: "", degree: "", gpa: "", institution: "", location: "", consistent: false)
* #work(company: "", dates: "", location: "", title: "")
* #project(dates: "", name: "", role: "", url: "")
* #extracurriculars(activity: "", dates: "")
* #generic-two-by-two(top-left: "", top-right: "", bottom-left: "", bottom-right: "")
* #generic-one-by-two(left: "", right: "")
*/

== Work Experience

#work(
  title: "Junior AI Engineer (full-stack, DevOps and AI engineering)",
  location: "Debrecen, Hungary",
  company: "Dataexpert Services Kft.",
  dates: dates-helper(start-date: "Nov 2025", end-date: "Present"),
)
- *Full-stack:* web applications for client projects and internal tools in Python, FastAPI and Vue.js, from REST APIs and database models to the front end
- *AI:* LLM-based features with LangChain (prompt engineering, workflow orchestration, and integration with external APIs and knowledge sources) that automate business processes
- *DevOps:* CI/CD pipelines, Docker, and deployment to Google Cloud, with monitoring in Prometheus and Grafana
- Features owned end to end, from requirements and solution design to implementation, testing and production support

#work(
  title: "Junior ASP.NET Full-Stack Developer",
  location: "Debrecen, Hungary",
  company: "Jakabnet Szoftverház Kft.",
  dates: dates-helper(start-date: "May 2025", end-date: "Oct 2025"),
)
- Full-stack web development in C\# and ASP.NET Core (MVC, Web API), with Razor Pages, HTML/CSS and JavaScript/jQuery on the front end
- SQL Server database work, including query performance tuning, and deployment and configuration on Windows Server
- Features delivered end to end, from user requirements to functional design, implementation and manual testing

#work(
  title: "Assistant System Administrator",
  location: "Debrecen, Hungary",
  company: "University of Debrecen, Faculty of Engineering",
  dates: dates-helper(start-date: "Jan 2024", end-date: "May 2024"),
)
- Technical support and maintenance: hardware troubleshooting, software installation and configuration, and help for end users

== Projects

// Each project is one block, so its bullets never split across a page break.
#block(breakable: false)[
#project(
  name: "Reframe",
  url: "github.com/PeterKelemen2/reframe",
  dates: dates-helper(start-date: "Oct 2026", end-date: "Present"),
)
- Video converter for TV seasons and films, built on HandBrake's presets. Set up one episode and apply it to the whole season: tracks are mapped by rules (language, role, codec), not by fixed track numbers
- Python 3.14 core and FastAPI server with WebSocket progress. The Vue 3, TypeScript, Pinia and PrimeVue UI runs in the browser and in a Tauri 2 desktop app
- Releases for Linux (AppImage, deb, rpm) and Windows (MSI, NSIS), and a Docker image for amd64 and arm64 with NVIDIA GPU encoding
- Own Matroska header writer for in-place metadata edits. Playwright tests in Chromium, Firefox and WebKit, and a fake FFmpeg that injects faults
]

#block(breakable: false)[
#project(
  name: "VortexDL",
  url: "github.com/PeterKelemen2/VortexDL",
  dates: dates-helper(start-date: "May 2026", end-date: "Present"),
)
- Self-hosted web front end for yt-dlp. Rewrote it from Python (FastAPI, nginx, supervisord) to one Go binary with the Vue 3 UI embedded: the Docker image went from 270 MB to 14 MB, and the server idles at about 20 MB of RAM
- The database migrates in place, so a Python install upgrades with its data. The job queue is a SQLite table that survives restarts; progress streams over Server-Sent Events
- Signature-checked yt-dlp updates, yt-dlp behind a proxy so links cannot reach the home network, argon2id password hashes, and an audit log that a test enforces on every endpoint
- Docker image from scratch with a static ffmpeg built without networking; it runs read-only, as a non-root user, with all capabilities dropped
]

#block(breakable: false)[
#project(
  name: "BlackBox Mod Manager",
  url: "github.com/PeterKelemen2/BlackBoxModManager",
  dates: dates-helper(start-date: "Aug 2026", end-date: "Present"),
)
- Mod manager for six Need for Speed games in .NET 10 and WPF (MVVM Toolkit). It installs three mod formats (loose files, ASI plugins, Binary scripts) in one deploy
- Every deploy builds a staging copy, verifies it against a hash record of the vanilla game, and only then swaps it in, so a failed install never breaks the game
- Forked the Nikki and Endscript modding libraries and moved them to current .NET: texture saves went from 46 s to 15 s. Mod scripts cannot write outside the game
- Self-updating installer and portable build with Velopack
]

#block(breakable: false)[
#project(
  name: "DotNetObd",
  url: "github.com/PeterKelemen2/DotNetObd",
  dates: dates-helper(start-date: "Mar 2026", end-date: "Present"),
)
- Live OBD-II dashboard for a car: a .NET 10 library for ELM327 adapters over Bluetooth or serial, an ASP.NET Core minimal API that streams over Server-Sent Events, and animated Vue 3 SVG gauges
- A poll schedule groups PIDs by interval and polls related PIDs faster when a value jumps. A Roslyn analyzer flags a schedule that misses a PID a calculated value needs
- Fuel use (L/h, L/100 km) calculated from mass air flow. A simulator runs the real schedule, so development needs no car
]

#block(breakable: false)[
#project(
  name: "Gameplay Time Tracker",
  url: "github.com/PeterKelemen2/GameplayTimeTracker",
  dates: dates-helper(start-date: "Jul 2024", end-date: "Present"),
)
- Over 1,200 downloads on GitHub
- Desktop app in C\# and WPF that tracks play time per game by monitoring processes, with themes that change at run time
- SteamGridDB API integration for game artwork, and local image generation
- Automated save backups, uploaded to a remote machine
]

#block(breakable: false)[
#project(
  name: "Blood cell movement tracking",
  url: "github.com/PeterKelemen2/ImageDifferenceCalculator",
  dates: dates-helper(start-date: "Jan 2024", end-date: "Apr 2024"),
)
- Computer vision app in Python and OpenCV for microscope videos: brightness normalisation, stabilisation and motion tracking
- Tracks red blood cell movement through absolute differences in a selected region, shown live in a Tkinter UI with localisation and themes
]

== Self-Hosted Infrastructure

#extracurriculars(
  activity: "Home server administrator",
  dates: dates-helper(start-date: "May 2024", end-date: "Present"),
)
- Debian server with services in Docker, monitored with Grafana and InfluxDB
- Networking through a Tailscale VPN mesh, custom DNS and a reverse proxy
- Media streaming, file synchronisation and other services for daily use
- Local large language models, and agentic AI workflows for software development

// #extracurriculars(
//   activity: "Java Tutor (Private)",
//   dates: "Present"
// )
// - Teach fundamentals of object-oriented programming using Java
// - Explain core concepts including variables, methods, classes, and control structures
// - Focus on developing programming mindset and problem-solving skills
// - Design exercises and practical tasks to reinforce understanding

== Skills
- *Languages*: C\#, Python, Go, TypeScript, JavaScript, Java, SQL, Bash, HTML/CSS
- *Backend*: ASP.NET Core, FastAPI, Go net/http, Spring Boot, REST, Server-Sent Events, WebSocket
- *Frontend and desktop*: Vue 3, Pinia, PrimeVue, Tailwind CSS, Razor Pages, jQuery, WPF, Tauri
- *AI*: LangChain, LLM integration, prompt engineering, local LLMs
- *Infrastructure and testing*: Docker, Linux, Google Cloud, CI/CD, GitHub Actions, Prometheus, Grafana, NGINX, Git, SQL Server, SQLite, pytest, Playwright, xUnit

== Education

#edu(
  institution: "University of Debrecen",
  location: "Debrecen, Hungary",
  dates: dates-helper(start-date: "Aug 2021", end-date: "Jan 2025"),
  degree: "Bachelor's degree, Computer Science",
)

#edu(
  institution: "Liceul Teoretic Carei",
  location: "Carei, Romania",
  dates: dates-helper(start-date: "Sept 2017", end-date: "Jul 2021"),
  degree: "High School Diploma in Mathematics and Computer Science",
)

== Languages
Hungarian, English, Romanian, German
