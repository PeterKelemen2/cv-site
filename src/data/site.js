// Page text outside the project cards. CONTENT.md is the source of truth:
// change it first, then mirror the change here.

export const email = 'peter.kelemen456@gmail.com'
export const githubUrl = 'https://github.com/PeterKelemen2'
export const linkedinUrl = 'https://www.linkedin.com/in/p%C3%A9ter-kelemen-b53167266/'

export const nav = {
  wordmark: 'petidev',
  links: [
    { label: 'Home', id: 'home' },
    { label: 'Projects', id: 'projects' },
    { label: 'Skills', id: 'skills' },
    { label: 'Contact', id: 'contact' },
  ],
  button: 'Email me',
}

export const hero = {
  name: 'Péter Kelemen',
  role: 'Mid-level software developer: desktop apps, backends and web UIs in C#, Python, Go and Vue.',
  intro:
    "I work as an AI engineer, and I'm looking for a software developer role. Most of what I build in my own time starts as a tool I want for myself: a video converter for my media server, a downloader for my home network, a mod manager for the racing games I grew up with, a dashboard for my car.",
  location: 'Remote, from Hungary (CET)',
  emailButton: 'Email me',
  githubButton: 'GitHub',
  linkedinButton: 'LinkedIn',
  projectsButton: 'See projects',
  railTitle: 'Smaller projects',
}

// The play/pause button in a mockup's title bar (cards and the large preview).
export const mockLabels = {
  pause: 'Pause preview',
  play: 'Play preview',
}

// The large preview that opens from a thumbnail on the hero board.
export const viewerLabels = {
  open: 'Enlarge preview',
  close: 'Close',
  project: 'See the project',
}

export const projectsSection = {
  title: 'Projects',
  otherTitle: 'Smaller projects',
  otherIntro: 'Weekend projects. The code is on GitHub.',
}

export const projectCardLabels = {
  highlights: 'Highlights',
  tech: 'Built with',
  techHint: 'Click one for details',
  techRole: 'Role in project',
  github: 'GitHub',
}

export const skillsSection = {
  title: 'Tools I use',
  groups: [
    {
      title: 'Languages',
      items: ['C#', 'Python', 'Go', 'TypeScript', 'JavaScript', 'Java', 'SQL'],
    },
    {
      title: 'Backend',
      items: ['ASP.NET', 'FastAPI', 'Go net/http', 'REST', 'WebSocket', 'Server-Sent Events'],
    },
    {
      title: 'Frontend and desktop',
      items: ['Vue 3', 'Pinia', 'Tailwind CSS', 'PrimeVue', 'WPF', 'Tauri'],
    },
    {
      title: 'Infrastructure and testing',
      items: ['Docker', 'Linux', 'SQLite', 'GitHub Actions', 'pytest', 'Playwright', 'xUnit'],
    },
  ],
}

export const contactSection = {
  title: 'Get in touch',
  text: 'Email is the best way to reach me. My work history is on LinkedIn, and all my public code is on GitHub.',
  githubLabel: 'github.com/PeterKelemen2',
  linkedinLabel: 'LinkedIn',
  footer: 'Built with Vue, Vite and Tailwind CSS.',
}
