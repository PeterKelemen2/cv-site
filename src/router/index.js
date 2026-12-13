import HomeView from '@/views/HomeView.vue'
import { createRouter } from '@/router/router'

// One page per language: /hu/ is the Hungarian copy of the home page.
const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/hu', name: 'home-hu', component: HomeView },
]

export default createRouter({ routes })
