// Kelemen Péter önéletrajza: the Hungarian copy of cv/cv.typ. Keep the two in step: the
// same entries, facts and numbers, in the same order. `npm run cv` builds both PDFs into
// public/; commit them with the sources. This repo is public: no phone number here.

#import "@preview/basic-resume:0.2.9": *

#let name = "Kelemen Péter"

#show: resume.with(
  author: name,
  accent-color: "#26428b",
  font: "Libertinus Serif",
  font-size: 10pt,
  paper: "a4",
  lang: "hu",
  author-position: left,
  personal-info-position: left,
)

// The contact line, written here rather than through the template, so a link can show a short
// text: the template prints each URL as its own label, and the LinkedIn one is too long.
#v(-0.85em)
#(
  (
    [Debrecen],
    link("mailto:peter.kelemen456@gmail.com")[peter.kelemen456\@gmail.com],
    link("https://petidev.hu/hu/")[petidev.hu],
    link("https://github.com/PeterKelemen2")[github.com/PeterKelemen2],
    link("https://www.linkedin.com/in/p%C3%A9ter-kelemen-b53167266/")[LinkedIn],
  ).join("  |  ")
)

== Szakmai tapasztalat

#work(
  title: "Junior AI Engineer (full-stack fejlesztés, DevOps és AI-fejlesztés)",
  location: "Debrecen",
  company: "Dataexpert Services Kft.",
  dates: dates-helper(start-date: "2025. nov.", end-date: "jelenleg"),
)
- *Full-stack:* webalkalmazások ügyfélprojektekhez és belső eszközökhöz Pythonban, FastAPI-val és Vue.js-sel, a REST API-tól és az adatbázis-modellektől a frontendig
- *AI:* LLM-alapú funkciók LangChainnel (prompt engineering, workflow-vezérlés, külső API-k és tudásforrások integrálása), amelyek üzleti folyamatokat automatizálnak
- *DevOps:* CI/CD pipeline-ok, Docker és telepítés Google Cloudra, monitorozás Prometheusszal és Grafanával
- Funkciók teljes életútja, az igényektől és a megoldás tervezésétől a fejlesztésen és tesztelésen át az éles üzem támogatásáig

#work(
  title: "Junior ASP.NET Full-Stack Developer",
  location: "Debrecen",
  company: "Jakabnet Szoftverház Kft.",
  dates: dates-helper(start-date: "2025. máj.", end-date: "2025. okt."),
)
- Full-stack webfejlesztés C\#-ban és ASP.NET Core-ral (MVC, Web API), a frontenden Razor Pages, HTML/CSS és JavaScript/jQuery
- SQL Server adatbázis-munka, köztük lekérdezések teljesítményhangolása, valamint telepítés és konfigurálás Windows Serveren
- Funkciók a felhasználói igényektől a funkcionális terven és a fejlesztésen át a manuális tesztelésig

#work(
  title: "Rendszergazda-asszisztens",
  location: "Debrecen",
  company: "Debreceni Egyetem, Műszaki Kar",
  dates: dates-helper(start-date: "2024. jan.", end-date: "2024. máj."),
)
- Műszaki támogatás és karbantartás: hardveres hibaelhárítás, szoftvertelepítés és -konfigurálás, felhasználói segítségnyújtás

== Projektek

// Each project is one block, so its bullets never split across a page break.
#block(breakable: false)[
#project(
  name: "Reframe",
  url: "github.com/PeterKelemen2/reframe",
  dates: dates-helper(start-date: "2026. okt.", end-date: "jelenleg"),
)
- Videókonvertáló sorozatokhoz és filmekhez, a HandBrake presetjeire építve. Egy epizód beállítása az egész évadra érvényes: a sávokat szabályok (nyelv, szerep, kodek) párosítják, nem rögzített sávszámok
- Python 3.14 mag és FastAPI szerver WebSocketes állapotjelzéssel. A Vue 3, TypeScript, Pinia és PrimeVue felület a böngészőben és egy Tauri 2 asztali appban is fut
- Kiadások Linuxra (AppImage, deb, rpm) és Windowsra (MSI, NSIS), valamint Docker-image amd64-re és arm64-re, NVIDIA GPU-s kódolással
- Saját Matroska-fejlécíró a metaadatok helyben szerkesztéséhez. Playwright-tesztek Chromiumban, Firefoxban és WebKitben, és egy ál-FFmpeg, amely hibákat szimulál
]

#block(breakable: false)[
#project(
  name: "VortexDL",
  url: "github.com/PeterKelemen2/VortexDL",
  dates: dates-helper(start-date: "2026. máj.", end-date: "jelenleg"),
)
- Saját üzemeltetésű webes felület a yt-dlp-hez. Python-ról (FastAPI, nginx, supervisord) egyetlen Go binárisra írtam át, beágyazott Vue 3 felülettel: a Docker-image 270 MB-ról 14 MB-ra csökkent, üresjáratban kb. 20 MB RAM-ot használ
- Az adatbázis helyben migrál, így egy Python-telepítés az adataival együtt frissül. A feladatsor egy SQLite-tábla, amely túléli az újraindítást; az állapot Server-Sent Eventsen érkezik
- Aláírás-ellenőrzött yt-dlp-frissítések, proxy mögött futó yt-dlp, így a linkek nem érik el az otthoni hálózatot, argon2id jelszóhashek, és auditnapló, amelyet egy teszt minden végponton kikényszerít
- Scratch alapú Docker-image hálózat nélkül fordított statikus ffmpeg-gel; csak olvasható fájlrendszerrel, nem root felhasználóként, minden capability nélkül fut
]

#block(breakable: false)[
#project(
  name: "BlackBox Mod Manager",
  url: "github.com/PeterKelemen2/BlackBoxModManager",
  dates: dates-helper(start-date: "2026. aug.", end-date: "jelenleg"),
)
- Modkezelő hat Need for Speed játékhoz, .NET 10-ben és WPF-ben (MVVM Toolkit). Három modtípust (sima fájlok, ASI pluginek, Binary szkriptek) telepít egyetlen lépésben
- Minden telepítés átmeneti másolatot épít, ellenőrzi az eredeti játék hashlistája alapján, és csak utána cseréli be, így egy hibás telepítés sosem rontja el a játékot
- Forkoltam és a jelenlegi .NET-re vittem a Nikki és az Endscript modkönyvtárat: a textúrák mentése 46 s-ról 15 s-ra gyorsult. A modszkriptek nem írhatnak a játékon kívülre
- Magát frissítő telepítő és hordozható változat Velopackkel
]

#block(breakable: false)[
#project(
  name: "DotNetObd",
  url: "github.com/PeterKelemen2/DotNetObd",
  dates: dates-helper(start-date: "2026. márc.", end-date: "jelenleg"),
)
- Élő OBD-II műszerfal autóhoz: .NET 10 könyvtár ELM327 adapterekhez Bluetoothon vagy soros porton, Server-Sent Eventsen streamelő ASP.NET Core minimal API, és animált Vue 3 SVG-műszerek
- Lekérdezési ütemezés, amely a PID-eket gyakoriság szerint csoportosítja, és egy érték megugrásakor a kapcsolódó PID-eket gyakrabban kérdezi le. Egy Roslyn analyzer jelzi, ha az ütemezésből hiányzik egy számított érték PID-je
- Fogyasztás (L/h, L/100 km) a légtömegáramból számolva. Egy szimulátor a valódi ütemezést futtatja, így a fejlesztéshez nem kell autó
]

#block(breakable: false)[
#project(
  name: "Gameplay Time Tracker",
  url: "github.com/PeterKelemen2/GameplayTimeTracker",
  dates: dates-helper(start-date: "2024. júl.", end-date: "jelenleg"),
)
- Több mint 1200 letöltés a GitHubon
- Asztali app C\#-ban és WPF-ben, amely folyamatfigyeléssel játékonként méri a játékidőt, futás közben váltható témákkal
- SteamGridDB API-integráció a játékok grafikáihoz, és helyi képgenerálás
- Automatikus mentésbiztonsági másolatok, feltöltve egy távoli gépre
]

#block(breakable: false)[
#project(
  name: "Vérsejtmozgás-követés",
  url: "github.com/PeterKelemen2/ImageDifferenceCalculator",
  dates: dates-helper(start-date: "2024. jan.", end-date: "2024. ápr."),
)
- Gépi látás alkalmazás Pythonban és OpenCV-vel mikroszkópos videókhoz: fényerő-normalizálás, képstabilizálás és mozgáskövetés
- A vörösvértestek mozgását egy kijelölt terület abszolút különbségeiből követi, élőben megjelenítve egy Tkinter felületen, lokalizációval és témákkal
]

== Saját infrastruktúra

#extracurriculars(
  activity: "Otthoni szerver üzemeltetése",
  dates: dates-helper(start-date: "2024. máj.", end-date: "jelenleg"),
)
- Debian szerver Dockerben futó szolgáltatásokkal, Grafanával és InfluxDB-vel monitorozva
- Hálózat Tailscale VPN-hálóval, saját DNS-sel és reverse proxyval
- Médiastreamelés, fájlszinkronizálás és más, napi használatú szolgáltatások
- Helyi nagy nyelvi modellek, és ágensalapú AI-munkafolyamatok a szoftverfejlesztéshez

== Készségek
- *Nyelvek*: C\#, Python, Go, TypeScript, JavaScript, Java, SQL, Bash, HTML/CSS
- *Backend*: ASP.NET Core, FastAPI, Go net/http, Spring Boot, REST, Server-Sent Events, WebSocket
- *Frontend és asztali*: Vue 3, Pinia, PrimeVue, Tailwind CSS, Razor Pages, jQuery, WPF, Tauri
- *AI*: LangChain, LLM-integráció, prompt engineering, helyi LLM-ek
- *Infrastruktúra és tesztelés*: Docker, Linux, Google Cloud, CI/CD, GitHub Actions, Prometheus, Grafana, NGINX, Git, SQL Server, SQLite, pytest, Playwright, xUnit

== Tanulmányok

#edu(
  institution: "Debreceni Egyetem",
  location: "Debrecen",
  dates: dates-helper(start-date: "2021. aug.", end-date: "2025. jan."),
  degree: "BSc, programtervező informatikus",
)

#edu(
  institution: "Liceul Teoretic Carei",
  location: "Nagykároly (Carei), Románia",
  dates: dates-helper(start-date: "2017. szept.", end-date: "2021. júl."),
  degree: "Érettségi, matematika–informatika szak",
)

== Nyelvek
Magyar, angol, román, német
