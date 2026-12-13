// Page text outside the project cards, in English and Hungarian: L(en, hu).
// CONTENT.md (English) and CONTENT.hu.md (Hungarian) are the source of truth:
// change them first, then mirror the change here.

import { L } from '../i18n.js'

export const email = 'peter.kelemen456@gmail.com'
export const githubUrl = 'https://github.com/PeterKelemen2'
export const linkedinUrl = 'https://www.linkedin.com/in/p%C3%A9ter-kelemen-b53167266/'
// Built from cv/cv.typ and cv/cv.hu.typ with `npm run cv`.
export const cvUrl = L('/peter-kelemen-cv.pdf', '/kelemen-peter-oneletrajz.pdf')

export const nav = {
  wordmark: 'petidev',
  label: L('Main', 'Fő navigáció'),
  links: [
    { label: L('Home', 'Főoldal'), id: 'home' },
    { label: L('Projects', 'Projektek'), id: 'projects' },
    { label: L('Skills', 'Eszközök'), id: 'skills' },
    { label: L('Contact', 'Kapcsolat'), id: 'contact' },
  ],
  button: L('Email me', 'E-mail'),
}

// The EN | HU switch in the navbar. Each option names its language in that language.
export const languageSwitch = {
  label: L('Language', 'Nyelv'),
  options: [
    { code: 'en', label: 'EN', name: 'English' },
    { code: 'hu', label: 'HU', name: 'Magyar' },
  ],
}

export const hero = {
  name: L('Péter Kelemen', 'Kelemen Péter'),
  role: L(
    'Mid-level software developer: desktop apps, backends and web UIs in C#, Python, Go and Vue.',
    'Medior szoftverfejlesztő: asztali alkalmazások, szerveroldali rendszerek és webes felületek C#, Python, Go és Vue alapokon.',
  ),
  intro: L(
    'At work I do full-stack, DevOps and AI engineering: web apps in Python and Vue, LLM features with LangChain that automate business processes, and their deployment to Google Cloud. In my own time I build the tools I want for my media server, my home network, my car and the racing games I grew up with.',
    'A munkahelyemen full-stack, DevOps és AI-fejlesztéssel foglalkozom: Python és Vue alapú webalkalmazásokat és üzleti folyamatokat automatizáló LLM-funkciókat készítek LangChainnel, és Google Cloudra telepítem őket. Szabadidőmben saját eszközöket építek a médiaszerveremhez, az otthoni hálózatomra, az autómhoz és a gyerekkorom autós játékaihoz.',
  ),
  location: L('Remote, from Hungary (CET)', 'Magyarország (CET), távmunka'),
  emailButton: L('Email me', 'E-mail küldése'),
  cvButton: L('CV (PDF)', 'Önéletrajz (PDF)'),
  githubButton: 'GitHub',
  linkedinButton: 'LinkedIn',
  projectsButton: L('See projects', 'A projektekhez'),
  railTitle: L('Smaller projects', 'Kisebb projektek'),
}

// The play/pause button in a mockup's title bar (cards and the large preview).
export const mockLabels = {
  pause: L('Pause preview', 'Előnézet megállítása'),
  play: L('Play preview', 'Előnézet lejátszása'),
}

// The large preview that opens from a thumbnail on the hero board.
export const viewerLabels = {
  open: L('Enlarge preview', 'Előnézet nagyítása'),
  close: L('Close', 'Bezárás'),
  project: L('See the project', 'Ugrás a projekthez'),
}

export const projectsSection = {
  title: L('Projects', 'Projektek'),
  otherTitle: L('Smaller projects', 'Kisebb projektek'),
  otherIntro: L(
    'The code for both is on GitHub.',
    'Mindkettő kódja a GitHubon van.',
  ),
}

export const projectCardLabels = {
  highlights: L('Highlights', 'Kiemelések'),
  tech: L('Built with', 'Technológiák'),
  techHint: L('Click one for details', 'Részletek kattintásra'),
  techRole: L('Role in project', 'Szerepe a projektben'),
  github: 'GitHub',
  // Screen reader label of the release tag beside the tagline; the tag comes from GitHub.
  release: L('Latest release', 'Legújabb kiadás'),
}

export const skillsSection = {
  title: L('Tools I use', 'Amivel dolgozom'),
  groups: [
    {
      title: L('Languages', 'Nyelvek'),
      items: ['C#', 'Python', 'Go', 'TypeScript', 'JavaScript', 'Java', 'SQL'],
    },
    {
      title: 'Backend',
      items: ['ASP.NET', 'FastAPI', 'Go net/http', 'REST', 'WebSocket', 'Server-Sent Events'],
    },
    {
      title: L('Frontend and desktop', 'Frontend és asztali'),
      items: ['Vue 3', 'Pinia', 'Tailwind CSS', 'PrimeVue', 'WPF', 'Tauri'],
    },
    {
      title: 'AI',
      items: [
        'LangChain',
        L('LLM integration', 'LLM-integráció'),
        'Prompt engineering',
        L('Local LLMs', 'Helyi LLM-ek'),
      ],
    },
    {
      title: L('Infrastructure and testing', 'Infrastruktúra és tesztelés'),
      items: [
        'Docker',
        'Linux',
        'Google Cloud',
        'GitHub Actions',
        'Prometheus',
        'Grafana',
        'SQLite',
        'pytest',
        'Playwright',
        'xUnit',
      ],
    },
  ],
}

export const contactSection = {
  title: L('Get in touch', 'Kapcsolat'),
  text: L(
    'Email is the best way to reach me. My work history is in my CV and on LinkedIn, and all my public code is on GitHub.',
    'E-mailben vagyok a legkönnyebben elérhető. A szakmai múltam az önéletrajzomban és a LinkedInen olvasható, a nyilvános kódom pedig a GitHubon.',
  ),
  cvLabel: L('CV (PDF)', 'Önéletrajz (PDF)'),
  githubLabel: 'github.com/PeterKelemen2',
  linkedinLabel: 'LinkedIn',
  footer: L(
    'Built with Vue, Vite and Tailwind CSS.',
    'Vue-val, Vite-tal és Tailwind CSS-sel készült.',
  ),
}
