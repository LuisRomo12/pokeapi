import { createRouter, createWebHistory } from 'vue-router'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // ********************************************
    // CAMBIO CLAVE: Redirección de la ruta raíz (/)
    // ********************************************
    {
      path: '/',
      redirect: '/login', // Redirige la raíz a la vista de Login
    },
    {
      path: '/pokemons',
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
    // RUTAS DE USUARIO ACTUALIZADAS
    {
        path: "/login",
        name: 'login',
        component: () => import('../views/LoginView.vue'),
    },
    {
        path: "/perfil",
        name: 'perfil',
        component: () => import('../views/PerfilView.vue'), // Asumiendo que has creado este archivo
    },
    // Opcional: Ruta de registro
    {
        path: "/register",
        name: 'register',
        // Usaremos la vista de login como temporal para registro, o puedes crear una nueva
        component: () => import('../views/LoginView.vue'), 
    },
    {
      path: "/:pathMatch(.*)*",
      name: 'NotFound',
      component: () => import('../views/NotFound.vue'),
    },
  ],
})

export default router