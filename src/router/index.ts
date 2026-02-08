import { createRouter, createWebHistory } from "vue-router"
import HomeView from "../views/HomeView.vue"
import SortView from "../views/SortView.vue"

const routes = [
  { path: "/", name: "home", component: HomeView },
  { path: "/sort/", name: "sort", component: SortView},
]

export default createRouter({
  history: createWebHistory(),
  routes,
})