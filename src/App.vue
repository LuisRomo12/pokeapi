<template>
  <div class="app-container">
    
    <header class="pokedex-header">
      <div class="header-content">
        <div class="header-nav-icons">
          <RouterLink to="/favoritos" class="favorites-button" title="Mis Favoritos">
              <svg class="heart-icon-nav" viewBox="0 0 24 24">
                <path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.11C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
          </RouterLink>

          <RouterLink to="/login" class="profile-button" title="Perfil de Usuario">
            <svg viewBox="0 0 24 24" class="profile-icon-nav">
                <path fill="currentColor" d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 10c4.42 0 8 1.79 8 4v2H4v-2c0-2.21 3.58-4 8-4z"/>
            </svg>
          </RouterLink>
        </div>
      </div>
    </header>

    <main class="pokedex-main-content">
      <RouterView />
    </main>

  </div>
</template>

<style scoped>
/* Estilos para el encabezado */
.pokedex-header {
  /* Estilos del header */
}

.header-content {
  /* Estilos del contenido del header */
}

.header-nav-icons {
  /* Contenedor de los íconos */
}

/* Estilo para los botones de navegación (Favoritos y Perfil) */
.favorites-button,
.profile-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 35px; /* Define el tamaño del contenedor del ícono */
  height: 35px;
  margin-left: 15px;
  color: var(--dark-gray); /* Color por defecto de los íconos */
  transition: color 0.2s;
  text-decoration: none; /* Asegura que no haya subrayado */
}

.favorites-button:hover,
.profile-button:hover {
  color: var(--primary-red); /* Color al pasar el ratón */
  background-color: transparent; /* Anula el hover de `base.css` */
}

/* Estilos de los SVGs */
.heart-icon-nav,
.profile-icon-nav {
    width: 24px;
    height: 24px;
    fill: currentColor; /* Usa el color del padre (.favorites-button o .profile-button) */
}

/* ... el resto de tus estilos de App.vue si existen ... */

</style>