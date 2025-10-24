import { createRouter, createWebHistory } from 'vue-router'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [

    {
      path: '/',
      name: 'pokemons',
      component: () => import('../views/PokemonsView.vue'),
    },
    {
      path: "/pokemons/:name",
      name: 'poke',
      component: () => import('../views/PokeView.vue'),
    },
    {
      path: "/favoritos",
      name: 'favoritos',
      component: () => import('../views/Favoritos.vue'),
    },
    {
      path: "/:pathMatch(.*)*",
      name: 'NotFound',
      component: () => import('../views/NotFound.vue'),
    },
  ],
})

export default router