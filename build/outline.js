// The page outline: the page's text as plain semantic HTML, which the build writes into
// <div id="app"> of each HTML entry (see vite.config.js), in that page's language. Search
// engines and browsers without JavaScript read it; with JavaScript, the app replaces it
// before the first paint, and an inline rule in the HTML hides it until then.
//
// All text comes from src/data/, so the outline follows CONTENT.md and CONTENT.hu.md with
// no copy of its own. Outside a browser, L(en, hu) returns { en, hu }; `text` picks one.

import * as site from '../src/data/site.js'
import { projects, otherProjects } from '../src/data/projects.js'
import { localePaths } from '../src/i18n.js'

const escape = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

export function renderOutline(locale) {
  const raw = (value) =>
    value && typeof value === 'object' && 'en' in value ? value[locale] : value
  const text = (value) => escape(raw(value))
  const link = (href, label, attrs = '') => `<a href="${escape(raw(href))}"${attrs}>${label}</a>`
  const external = ' target="_blank" rel="noopener noreferrer"'
  const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`

  const { nav, hero, languageSwitch, projectsSection, projectCardLabels: labels } = site
  const other = languageSwitch.options.find((option) => option.code !== locale)

  const navbar = `<header><nav aria-label="${text(nav.label)}">${list([
    link('#home', text(nav.wordmark)),
    ...nav.links.map((item) => link(`#${item.id}`, text(item.label))),
    link(
      localePaths[other.code],
      text(other.name),
      ` hreflang="${other.code}" lang="${other.code}"`,
    ),
    link(`mailto:${site.email}`, text(nav.button)),
  ])}</nav></header>`

  const home = `<section id="home">
<h1>${text(hero.name)}</h1>
<p>${text(hero.role)}</p>
${list([
  link(site.githubUrl, text(hero.githubButton), external),
  link(site.linkedinUrl, text(hero.linkedinButton), external),
  link(site.cvUrl, text(hero.cvButton), external),
  link(`mailto:${site.email}`, text(hero.emailButton)),
])}
<p>${text(hero.intro)}</p>
<p>${text(hero.location)}</p>
<h2>${text(site.workHistory.title)}</h2>
${list(site.workHistory.items.map((item) => `<strong>${text(item.name)}</strong>, ${text(item.dates)}: ${text(item.text)}`))}
</section>`

  const cards = projects.map(
    (project) => `<article id="${project.slug}">
<h3>${text(project.name)}</h3>
<p>${text(project.tagline)}. ${text(project.started)}</p>
<p><strong>${text(project.stat.value)}</strong>: ${text(project.stat.label)}</p>
<p>${text(project.description)}</p>
<h4>${text(labels.highlights)}</h4>
${list(project.features.map(text))}
<h4>${text(labels.tech)}</h4>
<dl>${project.technologies.map((tech) => `<dt>${text(tech.name)}</dt><dd>${text(tech.techDescription)}</dd>`).join('')}</dl>
<p>${link(project.githubUrl, `${text(labels.github)}: ${text(project.name)}`, external)}</p>
</article>`,
  )

  const smaller = `<section id="smaller">
<h3>${text(projectsSection.otherTitle)}</h3>
${list(otherProjects.map((item) => `${link(item.githubUrl, text(item.name), external)}: ${item.downloads ? `${text(item.downloads.value)} ${text(item.downloads.label)}. ` : ''}${text(item.text)} (${text(item.tech)})`))}
</section>`

  const skills = `<section id="skills">
<h2>${text(site.skillsSection.title)}</h2>
<dl>${site.skillsSection.groups.map((group) => `<dt>${text(group.title)}</dt><dd>${group.items.map(text).join(', ')}</dd>`).join('')}</dl>
</section>`

  const contact = site.contactSection
  const contactSection = `<section id="contact">
<h2>${text(contact.title)}</h2>
<p>${text(contact.text)}</p>
${list([
  link(`mailto:${site.email}`, text(site.email)),
  link(site.cvUrl, text(contact.cvLabel), external),
  link(site.githubUrl, text(contact.githubLabel), external),
  link(site.linkedinUrl, text(contact.linkedinLabel), external),
])}
<p>${text(contact.footer)}</p>
</section>`

  return `<div class="page-outline">
${navbar}
<main>
${home}
<section id="projects">
<h2>${text(projectsSection.title)}</h2>
${cards.join('\n')}
${smaller}
</section>
${skills}
${contactSection}
</main>
</div>`
}
