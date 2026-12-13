// Project data for the home view, in English and Hungarian: L(en, hu).
// CONTENT.md (English) and CONTENT.hu.md (Hungarian) are the source of truth
// for every string here: change them first, then mirror the change in this file.
// The card's motion mockup (ProjectMock.vue) is picked by slug.

import { L } from '../i18n.js'

export const projects = [
  {
    name: 'Reframe',
    slug: 'reframe',
    tagline: L(
      'Video converter for TV seasons and films',
      'Videókonvertáló sorozatokhoz és filmekhez',
    ),
    stat: {
      value: L('1 setup', '1 beállítás'),
      label: L('Encodes a whole season', 'Egy egész évadot kódol'),
    },
    description: L(
      "I built Reframe to convert whole TV seasons for my media server. It keeps HandBrake's presets and adds what HandBrake lacks: set up one episode and apply it to the season, check the crop before you encode, and edit track names and languages. It runs as a desktop app on Linux and Windows, or in Docker.",
      'A Reframe-et azért készítettem, hogy sorozatok teljes évadait konvertáljam a médiaszerveremhez. A HandBrake presetjeit használja, és pótolja, ami abból hiányzik: egy epizód beállítása az egész évadra érvényes, a képkivágás kódolás előtt ellenőrizhető, a sávok neve és nyelve szerkeszthető. Asztali appként fut Linuxon és Windowson, vagy Dockerben.',
    ),
    features: [
      L(
        'Tracks match by language and role, so a reordered episode still works',
        'Nyelv és szerep szerint párosít sávot, így a más sorrend sem gond',
      ),
      L(
        'A season grid shows which episode differs, such as a missing dub',
        'Táblázat jelzi az eltérő epizódot, például ha hiányzik a szinkron',
      ),
      L(
        'Hung FFmpeg runs are killed with their process tree, freeing the queue',
        'A beragadt FFmpeg folyamatfája leáll, és felszabadul a sor',
      ),
      L(
        'A fake FFmpeg injects faults, so the error paths are tested too',
        'Egy ál-FFmpeg hibákat szimulál, így a hibaágak is teszteltek',
      ),
      L(
        'A choice of FFmpeg builds lets older NVIDIA cards keep GPU encoding',
        'Választható FFmpeg-build: régebbi NVIDIA-kártyán is van GPU-s kódolás',
      ),
    ],
    githubUrl: 'https://github.com/PeterKelemen2/reframe',
    // The month of the first commit, shown beside the tagline.
    started: L('Since Oct 2026', '2026. október óta'),
    technologies: [
      {
        name: 'Python',
        techDescription: L(
          'The core and the server are Python 3.14. The core reads the source files, plans each job and builds the FFmpeg command. The server is FastAPI, with a WebSocket for queue progress. The reframe command line uses the same core.',
          'A mag és a szerver Python 3.14. A mag beolvassa a forrásfájlokat, megtervezi a feladatokat és összeállítja az FFmpeg-parancsot. A szerver FastAPI, a sor állapotát WebSocketen küldi. A reframe parancssori eszköz ugyanazt a magot használja.',
        ),
      },
      {
        name: 'Vue',
        techDescription: L(
          'The UI is Vue 3 with TypeScript, Pinia and PrimeVue. The same build runs in the browser and in the desktop app. Playwright runs every flow in Chromium, Firefox and WebKit, with accessibility checks.',
          'A felület Vue 3, TypeScripttel, Piniával és PrimeVue-val. Ugyanaz a build fut a böngészőben és az asztali appban. A Playwright minden folyamatot lefuttat Chromiumban, Firefoxban és WebKitben, akadálymentességi ellenőrzéssel.',
        ),
      },
      {
        name: 'Tauri',
        techDescription: L(
          'The desktop app is a Tauri 2 shell around the web UI, with the Python server as a sidecar. It adds native file dialogs, drag and drop, a tray icon, notifications and an updater. Builds: AppImage, deb and rpm for Linux, MSI and NSIS installers for Windows.',
          'Az asztali app egy Tauri 2 héj a webes felület körül, a Python-szerver sidecarként fut mellette. Natív fájlpárbeszédet, fogd és vidd támogatást, tálcaikont, értesítéseket és frissítőt ad hozzá. Buildek: AppImage, deb és rpm Linuxra, MSI és NSIS telepítő Windowsra.',
        ),
      },
      {
        name: 'Docker',
        techDescription: L(
          'The Docker image runs the server on a NAS or home server, for amd64 and arm64. A second compose file sets it up for NVIDIA cards. FFmpeg is not in the image: the first start downloads a build you pick.',
          'A Docker-image NAS-on vagy otthoni szerveren futtatja a szervert, amd64-re és arm64-re. Egy második compose fájl NVIDIA-kártyákra állítja be. Az FFmpeg nincs benne az image-ben: az első indításkor a kiválasztott build töltődik le.',
        ),
      },
    ],
  },
  {
    name: 'VortexDL',
    slug: 'vortexdl',
    tagline: L('Self-hosted front end for yt-dlp', 'Saját üzemeltetésű felület a yt-dlp-hez'),
    stat: {
      value: '270 → 14 MB',
      label: L('Image, Python to Go', 'Image, Python-ról Go-ra'),
    },
    description: L(
      'A web app for my home network that downloads videos and playlists with yt-dlp. Paste a link and pick a quality: the file goes to your browser or the media library. It fetches any link, so it is locked down like an internet-facing server. I rewrote it from Python to Go, and it idles at about 20 MB of RAM.',
      'Webes alkalmazás az otthoni hálózatomra: a yt-dlp-vel tölt le videókat és lejátszási listákat. Elég beilleszteni egy linket és minőséget választani, és a fájl a böngészőbe vagy a médiatárba kerül. Bármilyen linket letölt, ezért úgy védtem, mint egy internetre kitett szervert. Python-ról Go-ra írtam át, és üresjáratban kb. 20 MB RAM-ot foglal.',
    ),
    features: [
      L(
        'yt-dlp updates are signature-checked, so a tampered build never runs',
        'A yt-dlp frissítéseinek aláírását ellenőrzi, így módosított build nem fut',
      ),
      L(
        'A restart loses no jobs: the queue is a SQLite table',
        'Újraindításkor nem vész el feladat: a sor egy SQLite-tábla',
      ),
      L(
        "yt-dlp runs behind a proxy, so links can't reach my home network",
        'A yt-dlp proxy mögött fut, a linkek nem érik el az otthoni hálózatom',
      ),
      L(
        'ffmpeg is built without networking, so it cannot get around the proxy',
        'Az ffmpeg hálózat nélkül fordul, így nem kerülheti meg a proxyt',
      ),
      L(
        "A security change can't succeed without its line in the audit log",
        'Biztonsági változás nem mehet végbe naplóbejegyzés nélkül',
      ),
    ],
    githubUrl: 'https://github.com/PeterKelemen2/VortexDL',
    // The month of the first commit, shown beside the tagline.
    started: L('Since May 2026', '2026. május óta'),
    technologies: [
      {
        name: 'Go',
        techDescription: L(
          'The server is one Go binary: the HTTP API, sessions with argon2id password hashes, the job workers that run yt-dlp, and the yt-dlp version manager. It replaced a FastAPI, nginx and supervisord stack. The database migrates in place, so an old Python install upgrades with its data.',
          'A szerver egyetlen Go bináris: a HTTP API, a munkamenetek argon2id jelszóhashekkel, a yt-dlp-t futtató workerek és a yt-dlp verziókezelője. Egy FastAPI, nginx és supervisord stacket váltott le. Az adatbázis helyben migrál, így egy régi Python-telepítés az adataival együtt frissül.',
        ),
      },
      {
        name: 'Vue',
        techDescription: L(
          'The frontend is Vue 3 and Tailwind CSS 4, built with Vite and embedded in the Go binary. Vue is its only runtime package: the router and the stores are local code. It follows jobs over Server-Sent Events and loads no remote images: the server re-encodes the thumbnails.',
          'A frontend Vue 3 és Tailwind CSS 4, Vite-tal buildelve és a Go binárisba ágyazva. Egyetlen futásidejű csomagja a Vue: a router és a store-ok saját kód. A feladatokat Server-Sent Eventsen követi, és nem tölt be távoli képet: a bélyegképeket a szerver kódolja újra.',
        ),
      },
      {
        name: 'Docker',
        techDescription: L(
          'The image starts from scratch, with a static ffmpeg that I build for it with networking compiled out. It runs read-only, as a non-root user, with all capabilities dropped. The download is 14 MB, down from 270 MB for the Python image.',
          'Az image scratch alapú, egy statikus ffmpeg-gel, amelyet hálózati támogatás nélkül fordítok hozzá. Csak olvasható fájlrendszerrel, nem root felhasználóként fut, minden capability nélkül. A letöltés 14 MB, a Python-image 270 MB-jával szemben.',
        ),
      },
    ],
  },
  {
    name: 'BlackBox Mod Manager',
    slug: 'bmm',
    tagline: L('Mod manager for six Need for Speed games', 'Modkezelő hat Need for Speed játékhoz'),
    stat: {
      value: '3 → 1',
      label: L('Mod formats, one deploy', 'Modtípus, egy deploy'),
    },
    description: L(
      'A mod manager for the six Need for Speed games that EA Black Box made, from Underground to Undercover. Their mods come in three formats, and no manager handled all of them. Profiles keep the mods and their order, and Revert puts the game back to vanilla. It runs on Windows and under Wine.',
      'Modkezelő az EA Black Box hat Need for Speed játékához, az Undergroundtól az Undercoverig. Háromféle modformátum létezik hozzájuk, és egyik modkezelő sem kezelte mindhármat. A profilok megőrzik a modokat és a sorrendjüket, a Revert pedig visszaállítja az eredeti játékot. Windowson és Wine alatt fut.',
    ),
    features: [
      L(
        'Installs go to a staging copy: a failure never breaks the game',
        'A telepítés egy átmeneti másolatba megy: hiba esetén a játék ép marad',
      ),
      L(
        'Game files are hashed, so a deploy catches edits by other tools',
        'A játékfájlok hashe minden deploy előtt kiszűri a külső módosítást',
      ),
      L(
        'A profile holds every answer, so a deploy asks no questions',
        'A profil minden választ rögzít, így a deploy nem kérdez semmit',
      ),
      L(
        'Conflicts are checked per field, so two mods can share a file',
        'Mezőnként ellenőrzi az ütközést, így két mod osztozhat egy fájlon',
      ),
      L(
        "A mod script can't write outside the game; risky commands are refused",
        'Modszkript nem írhat a játékon kívülre; a kockázatos parancs tiltott',
      ),
    ],
    githubUrl: 'https://github.com/PeterKelemen2/BlackBoxModManager',
    // The month of the first commit, shown beside the tagline.
    started: L('Since Aug 2026', '2026. augusztus óta'),
    technologies: [
      {
        name: '.NET',
        techDescription: L(
          "The core is a .NET 10 library: the vanilla record, the staging copy and three install engines. Binary mods use my forks of Nikki and Endscript, moved to current .NET, with parallel compression: a texture save takes 15 s, not 46. A second route runs the user's own Binary 2.8.3.",
          'A mag egy .NET 10 könyvtár: az eredeti állapot rögzítése, az átmeneti másolat és három telepítőmotor. A Binary modok a Nikki és az Endscript saját forkján futnak: átvittem őket a jelenlegi .NET-re, és párhuzamos tömörítéssel egy textúramentés 46 helyett 15 s. Egy második út a felhasználó saját Binary 2.8.3-át futtatja.',
        ),
      },
      {
        name: 'WPF',
        techDescription: L(
          'The UI is WPF with the MVVM Toolkit: the mod list, the load order, the options of each mod and the profiles. Velopack builds the releases: a Setup.exe that updates itself, and a portable zip.',
          'A felület WPF, MVVM Toolkittel: a modlista, a betöltési sorrend, az egyes modok beállításai és a profilok. A kiadásokat a Velopack készíti: egy magát frissítő Setup.exe és egy hordozható zip.',
        ),
      },
    ],
  },
  {
    name: 'DotNetObd',
    slug: 'dotnetobd',
    tagline: L('Live OBD-II dashboard for my car', 'Élő OBD-II műszerfal az autómhoz'),
    stat: {
      value: '2 s → 200 ms',
      label: L('Fuel reads as you accelerate', 'Fogyasztásmérés gyorsításkor'),
    },
    description: L(
      'A browser dashboard for live data from my car, read through an ELM327 adapter over Bluetooth or serial. The adapter answers one request at a time, so a schedule decides what to ask for and how often: RPM several times a second, coolant every few seconds. It also works out fuel use while I drive.',
      'Böngészős műszerfal az autóm élő adataihoz, amelyeket egy ELM327 adapter olvas ki Bluetoothon vagy soros porton. Az adapter egyszerre egy kérésre válaszol, ezért egy ütemezés dönti el, mit és milyen gyakran kérdezzen le: a fordulatszámot másodpercenként többször, a hűtővizet néhány másodpercenként. Vezetés közben a fogyasztást is kiszámolja.',
    ),
    features: [
      L(
        'A Roslyn analyzer flags a broken poll schedule before it ever runs',
        'Roslyn analyzer jelzi a hibás ütemezést, még mielőtt lefutna',
      ),
      L(
        'The simulator runs the real schedule: no car needed to test',
        'A szimulátor a valódi ütemezést futtatja: teszteléshez nem kell autó',
      ),
      L(
        'A slow browser tab gets the newest value, never a backlog',
        'Lassú böngészőfül a legfrissebb értéket kapja, nem a lemaradást',
      ),
      L(
        'An edited poll schedule takes effect at once, with no restart',
        'A módosított ütemezés azonnal érvényes, újraindítás nélkül',
      ),
      L(
        'The link to the adapter reconnects on its own when it drops',
        'Ha megszakad a kapcsolat az adapterrel, magától újracsatlakozik',
      ),
    ],
    githubUrl: 'https://github.com/PeterKelemen2/DotNetObd',
    // The month of the first commit, shown beside the tagline.
    started: L('Since Mar 2026', '2026. március óta'),
    technologies: [
      {
        name: '.NET',
        techDescription: L(
          'The core is a .NET 10 library whose only package is System.IO.Ports. It handles the ELM327 serial link, typed PIDs (RPM, speed, coolant, MAF, fuel use) and a schedule that groups PIDs by poll interval. A Roslyn analyzer warns when a schedule misses a PID that a calculated value needs.',
          'A mag egy .NET 10 könyvtár, egyetlen csomagja a System.IO.Ports. Kezeli az ELM327 soros kapcsolatot, a típusos PID-eket (fordulatszám, sebesség, hűtővíz, MAF, fogyasztás) és egy ütemezést, amely a PID-eket lekérdezési gyakoriság szerint csoportosítja. Egy Roslyn analyzer figyelmeztet, ha az ütemezésből hiányzik egy számított érték egyik PID-je.',
        ),
      },
      {
        name: 'ASP.NET',
        techDescription: L(
          'A minimal API serves the latest values over REST and a Server-Sent Events stream. A background service runs the poll loop and reconnects when the adapter drops. Razor pages edit the poll schedule. A simulator makes values on the same schedule for development.',
          'Egy minimal API REST-en és Server-Sent Events streamen adja a legfrissebb értékeket. Egy háttérszolgáltatás futtatja a lekérdezési ciklust, és újracsatlakozik, ha az adapter kapcsolata megszakad. Razor oldalakon szerkeszthető az ütemezés. Fejlesztéshez egy szimulátor ugyanarra az ütemezésre generál értékeket.',
        ),
      },
      {
        name: 'Vue',
        techDescription: L(
          'The dashboard is Vue 3 with Vite. One composable follows the SSE stream and falls back to polling. The gauges are animated SVG, smoothed on each frame. A settings view picks the serial port and baud rate.',
          'A műszerfal Vue 3, Vite-tal. Egy composable követi az SSE streamet, és szükség esetén lekérdezésre vált. A műszerek animált SVG-k, minden képkockán simítva. A beállítások nézetben választható a soros port és a baud rate.',
        ),
      },
    ],
  },
]

export const otherProjects = [
  {
    name: 'plasma-snow',
    text: L(
      'A snowfall wallpaper for KDE Plasma 6. It draws in one GPU pass and stops when a window covers the desktop.',
      'Havazó háttérkép KDE Plasma 6-hoz. Egyetlen GPU-menetben rajzol, és megáll, ha egy ablak eltakarja az asztalt.',
    ),
    tech: 'QML · GLSL',
    githubUrl: 'https://github.com/PeterKelemen2/plasma-snow',
  },
  {
    name: 'Gameplay Time Tracker',
    text: L(
      'My first serious project, from 2024: it tracks play time per game and backs up saves.',
      'Az első komoly projektem, 2024-ből: játékonként méri a játékidőt, és távoli gépre menti a játékmentéseket.',
    ),
    tech: 'C# · WPF',
    // Release downloads on GitHub (1,238 in December 2026). Shown as a figure on the tag and the
    // hero rail.
    downloads: { value: L('1,200+', '1200+'), label: L('downloads', 'letöltés') },
    githubUrl: 'https://github.com/PeterKelemen2/GameplayTimeTracker',
  },
]
