import './style.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')

// The page renders after the browser has looked for the #section in the address, so a link
// such as /hu/#projects (the language switch makes these) would open at the top. Go to the
// section right after the mount, before the first paint (the app script is render-blocking,
// see vite.config.js), and again once the fonts are in, in case the font swap moved it.
function scrollToSection() {
  const id = decodeURIComponent(location.hash.slice(1))
  document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
}

if (location.hash) {
  scrollToSection()
  document.fonts.ready.then(scrollToSection)
}
