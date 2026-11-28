import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import TechLeadView from '../views/TechLeadView.vue'
import Svetlana from '../views/Svetlana.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/dima', name: 'Dima', component: TechLeadView },
    { path: '/sveta', name: 'Sveta', component: Svetlana },
  ],
})

export default router
