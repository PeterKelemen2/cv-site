import './style.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')

// The page renders after the browser has looked for the #section in the address, so a link
// such as /hu/#projects (the language switch makes these) would open at the top. Go to the
// section once the page and its fonts are in place, without the smooth scroll.
if (location.hash) {
  document.fonts.ready.then(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  })
}
