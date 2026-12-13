// Page text outside the project cards. CONTENT.md is the source of truth:
// change it first, then mirror the change here.

export const email = 'peter.kelemen456@gmail.com'
export const githubUrl = 'https://github.com/PeterKelemen2'

export const nav = {
  links: [
    { label: 'Home', id: 'home' },
    { label: 'Projects', id: 'projects' },
    { label: 'Skills', id: 'skills' },
    { label: 'Contact', id: 'contact' },
  ],
  button: 'Email me',
}

export const hero = {
  greeting: "Hi, I'm",
  name: 'Péter Kelemen',
  typedPrefix: 'I build',
  typedPhrases: [
    'desktop apps',
    'self-hosted tools',
    'web apps',
    'mod tools for old games',
    'car dashboards',
  ],
  intro:
    "I'm a software developer. Most of what I build starts as a tool I want for myself: a video converter for my media server, a downloader for my home network, a mod manager for the racing games I grew up with. I work mostly in C#, Python, Go and Vue.",
  location: 'Available remotely',
  emailButton: 'Email me',
  githubButton: 'GitHub',
  projectsButton: 'See projects ↓',
  sideCard: { kicker: '// dotnetobd', badge: '● demo', gaugeLabel: 'RPM', gaugeMax: 8000 },
}

export const projectsSection = {
  kicker: 'work',
  title: 'Projects',
  otherTitle: 'Smaller projects',
  otherIntro: 'Weekend projects. The code is on GitHub.',
}

export const projectCardLabels = {
  highlights: '// highlights',
  preview: '// preview',
  techRole: '// role in project',
  github: 'GitHub',
}

export const skillsSection = {
  kicker: 'stack',
  title: 'Tools I use',
  groups: [
    {
      title: 'Languages',
      colors: ['#3b82f6', '#a855f7'],
      items: ['C#', 'Python', 'Go', 'TypeScript', 'JavaScript', 'Java', 'SQL'],
    },
    {
      title: 'Backend',
      colors: ['#512bd4', '#1ba1e2'],
      items: ['ASP.NET', 'FastAPI', 'Go net/http', 'REST', 'WebSocket', 'Server-Sent Events'],
    },
    {
      title: 'Frontend and desktop',
      colors: ['#41b883', '#35495e'],
      items: ['Vue 3', 'Pinia', 'Tailwind CSS', 'PrimeVue', 'WPF', 'Tauri'],
    },
    {
      title: 'Infrastructure and testing',
      colors: ['#1d63ed', '#2496ed'],
      items: ['Docker', 'Linux', 'SQLite', 'GitHub Actions', 'pytest', 'Playwright', 'xUnit'],
    },
  ],
}

export const contactSection = {
  kicker: 'contact',
  title: 'Get in touch',
  text: 'Email is the best way to reach me. All my public code is on GitHub, including the projects that are not on this page.',
  githubLabel: 'github.com/PeterKelemen2',
  footer: 'Built with Vue, Vite and Tailwind CSS.',
}
