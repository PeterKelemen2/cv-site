# Az oldal szövegei (magyar)

This file is the ground truth for the Hungarian text on petidev.hu, at `/hu/`. It mirrors
`CONTENT.md` section by section: the layout, links, labels that stay in English (names,
technologies, GitHub) and every note on behaviour are in `CONTENT.md` and are not repeated
here. Change a text in both files, then in `src/data/`, where each string is `L(en, hu)`.

Writing rules: the same as in `CONTENT.md` (first person, plain words, short sentences, real
numbers). Avoid addressing the reader where a neutral form works ("Elég beilleszteni…",
"Részletek kattintásra"). The name is in Hungarian order: Kelemen Péter.

---

## Page meta (`hu/index.html`)

- **Title:** Kelemen Péter | Szoftverfejlesztő | petidev
- **Site name:** petidev
- **Description:** Kelemen Péter, szoftverfejlesztő. Projektek: Reframe, VortexDL, BlackBox Mod Manager és DotNetObd.
- **Open Graph / Twitter:** the same title and description; the image is the English one.

---

## Navbar

- **Screen reader label:** Fő navigáció
- **Links:** Főoldal (`#home`), Projektek (`#projects`), Eszközök (`#skills`), Kapcsolat (`#contact`)
- **Button:** E-mail
- **Language switch:** label "Nyelv"; options EN (English), HU (Magyar)

---

## Hero (`#home`)

- **Heading:** Kelemen Péter
- **Role line:** Szoftverfejlesztő: asztali alkalmazások, szerveroldali rendszerek és webes felületek C#, Python, Go és Vue alapokon.
- **Buttons:** first row GitHub · LinkedIn · Önéletrajz (PDF) (`/kelemen-peter-oneletrajz.pdf`); second row A projektekhez · E-mail küldése
- **Intro:**
  > A munkahelyemen full-stack és DevOps feladatokon dolgozom: Python és Vue alapú
  > webalkalmazásokat fejlesztek és telepítek Google Cloudra, időnként pedig AI-funkciókat is
  > készítek, például chatbotokat és MCP-szervereket. Szabadidőmben saját eszközöket építek a
  > médiaszerveremhez, az otthoni hálózatomra, az autómhoz és a gyerekkorom autós játékaihoz.
- **Location line:** Debrecen, Magyarország (CET)
- **Work history:** label: Munka és tanulmányok
  | Name | Dates | Line |
  | --- | --- | --- |
  | Dataexpert Services Kft. | 2025. november óta | Full-stack, DevOps és AI-funkciók |
  | Jakabnet Szoftverház Kft. | 2025. májustól októberig | Full-stack webalkalmazások C#-ban és ASP.NET Core-ral |
  | Debreceni Egyetem | 2021-től 2025-ig | BSc, programtervező informatikus |
- **Preview button label:** Előnézet nagyítása: <projekt neve>
- **Large preview:** Ugrás a projekthez · Bezárás
- **Board:** each project's tagline under its name (the taglines below)
- **Rail:** Kisebb projektek; Gameplay Time Tracker · 1200+ letöltés

---

## Projektek (`#projects`)

- **Title:** Projektek
- **Card labels:** Kiemelések · Technológiák · Részletek kattintásra · Szerepe a projektben
- **Release tag label:** Legújabb kiadás: <tag>
- **Mockup button labels:** Előnézet megállítása: <projekt neve> · Előnézet lejátszása: <projekt neve>

### 1. Reframe

- **Tagline:** Videókonvertáló sorozatokhoz és filmekhez
- **Stat:** 1 beállítás / Egy egész évadot kódol
- **Started:** 2026. október óta
- **Description:**
  > A Reframe-et azért készítettem, hogy sorozatok teljes évadait konvertáljam a
  > médiaszerveremhez. A HandBrake presetjeit használja, és pótolja, ami abból hiányzik: egy
  > epizód beállítása az egész évadra érvényes, a képkivágás kódolás előtt ellenőrizhető, a
  > sávok neve és nyelve szerkeszthető. Asztali appként fut Linuxon és Windowson, vagy
  > Dockerben.
- **Highlights:**
  - Nyelv és szerep szerint párosít sávot, így a más sorrend sem gond
  - Táblázat jelzi az eltérő epizódot, például ha hiányzik a szinkron
  - A beragadt FFmpeg folyamatfája leáll, és felszabadul a sor
  - Egy ál-FFmpeg hibákat szimulál, így a hibaágak is teszteltek
  - Választható FFmpeg-build: régebbi NVIDIA-kártyán is van GPU-s kódolás
- **Technologies:**
  - **Python:** A mag és a szerver Python 3.14. A mag beolvassa a forrásfájlokat, megtervezi a feladatokat és összeállítja az FFmpeg-parancsot. A szerver FastAPI, a sor állapotát WebSocketen küldi. A reframe parancssori eszköz ugyanazt a magot használja.
  - **Vue:** A felület Vue 3, TypeScripttel, Piniával és PrimeVue-val. Ugyanaz a build fut a böngészőben és az asztali appban. A Playwright minden folyamatot lefuttat Chromiumban, Firefoxban és WebKitben, akadálymentességi ellenőrzéssel.
  - **Tauri:** Az asztali app egy Tauri 2 héj a webes felület körül, a Python-szerver sidecarként fut mellette. Natív fájlpárbeszédet, fogd és vidd támogatást, tálcaikont, értesítéseket és frissítőt ad hozzá. Buildek: AppImage, deb és rpm Linuxra, MSI és NSIS telepítő Windowsra.
  - **Docker:** A Docker-image NAS-on vagy otthoni szerveren futtatja a szervert, amd64-re és arm64-re. Egy második compose fájl NVIDIA-kártyákra állítja be. Az FFmpeg nincs benne az image-ben: az első indításkor a kiválasztott build töltődik le.

### 2. VortexDL

- **Tagline:** Saját üzemeltetésű felület a yt-dlp-hez
- **Stat:** 270 → 14 MB / Image, Python-ról Go-ra
- **Started:** 2026. május óta
- **Description:**
  > Webes alkalmazás az otthoni hálózatomra: a yt-dlp-vel tölt le videókat és lejátszási
  > listákat. Elég beilleszteni egy linket és minőséget választani, és a fájl a böngészőbe
  > vagy a médiatárba kerül. Bármilyen linket letölt, ezért úgy védtem, mint egy internetre
  > kitett szervert. Python-ról Go-ra írtam át, és üresjáratban kb. 20 MB RAM-ot foglal.
- **Highlights:**
  - A yt-dlp frissítéseinek aláírását ellenőrzi, így módosított build nem fut
  - Újraindításkor nem vész el feladat: a sor egy SQLite-tábla
  - A yt-dlp proxy mögött fut, a linkek nem érik el az otthoni hálózatom
  - Az ffmpeg hálózat nélkül fordul, így nem kerülheti meg a proxyt
  - Biztonsági változás nem mehet végbe naplóbejegyzés nélkül
- **Technologies:**
  - **Go:** A szerver egyetlen Go bináris: a HTTP API, a munkamenetek argon2id jelszóhashekkel, a yt-dlp-t futtató workerek és a yt-dlp verziókezelője. Egy FastAPI, nginx és supervisord stacket váltott le. Az adatbázis helyben migrál, így egy régi Python-telepítés az adataival együtt frissül.
  - **Vue:** A frontend Vue 3 és Tailwind CSS 4, Vite-tal buildelve és a Go binárisba ágyazva. Egyetlen futásidejű csomagja a Vue: a router és a store-ok saját kód. A feladatokat Server-Sent Eventsen követi, és nem tölt be távoli képet: a bélyegképeket a szerver kódolja újra.
  - **Docker:** Az image scratch alapú, egy statikus ffmpeg-gel, amelyet hálózati támogatás nélkül fordítok hozzá. Csak olvasható fájlrendszerrel, nem root felhasználóként fut, minden capability nélkül. A letöltés 14 MB, a Python-image 270 MB-jával szemben.

### 3. BlackBox Mod Manager

- **Tagline:** Modkezelő hat Need for Speed játékhoz
- **Stat:** 3 → 1 / Modtípus, egy deploy
- **Started:** 2026. augusztus óta
- **Description:**
  > Modkezelő az EA Black Box hat Need for Speed játékához, az Undergroundtól az Undercoverig.
  > Háromféle modformátum létezik hozzájuk, és egyik modkezelő sem kezelte mindhármat. A
  > profilok megőrzik a modokat és a sorrendjüket, a Revert pedig visszaállítja az eredeti
  > játékot. Windowson és Wine alatt fut.
- **Highlights:**
  - A telepítés egy átmeneti másolatba megy: hiba esetén a játék ép marad
  - A játékfájlok hashe minden deploy előtt kiszűri a külső módosítást
  - A profil minden választ rögzít, így a deploy nem kérdez semmit
  - Mezőnként ellenőrzi az ütközést, így két mod osztozhat egy fájlon
  - Modszkript nem írhat a játékon kívülre; a kockázatos parancs tiltott
- **Technologies:**
  - **.NET:** A mag egy .NET 10 könyvtár: az eredeti állapot rögzítése, az átmeneti másolat és három telepítőmotor. A Binary modok a Nikki és az Endscript saját forkján futnak: átvittem őket a jelenlegi .NET-re, és párhuzamos tömörítéssel egy textúramentés 46 helyett 15 s. Egy második út a felhasználó saját Binary 2.8.3-át futtatja.
  - **WPF:** A felület WPF, MVVM Toolkittel: a modlista, a betöltési sorrend, az egyes modok beállításai és a profilok. A kiadásokat a Velopack készíti: egy magát frissítő Setup.exe és egy hordozható zip.

### 4. DotNetObd

- **Tagline:** Élő OBD-II műszerfal az autómhoz
- **Stat:** 2 s → 200 ms / Fogyasztásmérés gyorsításkor
- **Started:** 2026. március óta
- **Description:**
  > Böngészős műszerfal az autóm élő adataihoz, amelyeket egy ELM327 adapter olvas ki
  > Bluetoothon vagy soros porton. Az adapter egyszerre egy kérésre válaszol, ezért egy ütemezés
  > dönti el, mit és milyen gyakran kérdezzen le: a fordulatszámot másodpercenként többször, a
  > hűtővizet néhány másodpercenként. Vezetés közben a fogyasztást is kiszámolja.
- **Highlights:**
  - Roslyn analyzer jelzi a hibás ütemezést, még mielőtt lefutna
  - A szimulátor a valódi ütemezést futtatja: teszteléshez nem kell autó
  - Lassú böngészőfül a legfrissebb értéket kapja, nem a lemaradást
  - A módosított ütemezés azonnal érvényes, újraindítás nélkül
  - Ha megszakad a kapcsolat az adapterrel, magától újracsatlakozik
- **Technologies:**
  - **.NET:** A mag egy .NET 10 könyvtár, egyetlen csomagja a System.IO.Ports. Kezeli az ELM327 soros kapcsolatot, a típusos PID-eket (fordulatszám, sebesség, hűtővíz, MAF, fogyasztás) és egy ütemezést, amely a PID-eket lekérdezési gyakoriság szerint csoportosítja. Egy Roslyn analyzer figyelmeztet, ha az ütemezésből hiányzik egy számított érték egyik PID-je.
  - **ASP.NET:** Egy minimal API REST-en és Server-Sent Events streamen adja a legfrissebb értékeket. Egy háttérszolgáltatás futtatja a lekérdezési ciklust, és újracsatlakozik, ha az adapter kapcsolata megszakad. Razor oldalakon szerkeszthető az ütemezés. Fejlesztéshez egy szimulátor ugyanarra az ütemezésre generál értékeket.
  - **Vue:** A műszerfal Vue 3, Vite-tal. Egy composable követi az SSE streamet, és szükség esetén lekérdezésre vált. A műszerek animált SVG-k, minden képkockán simítva. A beállítások nézetben választható a soros port és a baud rate.

---

## Kisebb projektek (`#smaller`)

- **Heading:** Kisebb projektek
- **Items:**
  - **plasma-snow:** Havazó háttérkép KDE Plasma 6-hoz. Egyetlen GPU-menetben rajzol, és megáll, ha egy ablak eltakarja az asztalt. (QML · GLSL)
  - **Gameplay Time Tracker:** Az első komoly projektem, 2024-ből: játékonként méri a játékidőt, és távoli gépre menti a játékmentéseket. (C# · WPF) Figure: 1200+ letöltés

---

## Eszközök (`#skills`)

- **Title:** Amivel dolgozom
- **Groups:**
  - **Nyelvek:** C#, Python, Go, TypeScript, JavaScript, SQL
  - **Backend:** ASP.NET, FastAPI, Go net/http, REST, WebSocket, Server-Sent Events
  - **Frontend és asztali:** Vue 3, Pinia, Tailwind CSS, PrimeVue, WPF, Tauri
  - **AI:** LangChain, LLM-integráció, Prompt engineering, MCP-szerverek, Helyi LLM-ek
  - **Infrastruktúra és tesztelés:** Docker, Linux, Google Cloud, GitHub Actions, Prometheus, Grafana, SQLite, pytest, Playwright, xUnit

---

## Kapcsolat (`#contact`)

- **Title:** Kapcsolat
- **Text:**
  > E-mailben vagyok a legkönnyebben elérhető. A teljes szakmai múltam az önéletrajzomban és a
  > LinkedInen olvasható, a nyilvános kódom pedig a GitHubon.
- **Buttons:** peter.kelemen456@gmail.com · Önéletrajz (PDF) · github.com/PeterKelemen2 · LinkedIn
- **Footer:** Vue-val, Vite-tal és Tailwind CSS-sel készült.

