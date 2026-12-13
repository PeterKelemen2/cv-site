import HomeView from '@/views/HomeView.vue'
import { createRouter } from '@/router/router'

const routes = [{ path: '/', name: 'home', component: HomeView }]

export default createRouter({ routes })
