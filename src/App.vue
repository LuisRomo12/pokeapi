<template>
  <div class="app-container">
    
    <header class="pokedex-header">
      <div class="header-content">
        <div class="header-nav-icons">
          <RouterLink to="/favoritos" class="favorites-button" title="Mis Favoritos">
              </RouterLink>

          <RouterLink to="/login" class="profile-button" title="Perfil de Usuario">
            
                <path fill="currentColor" d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 10c4.42 0 8 1.79 8 4v2H4v-2c0-2.21 3.58-4 8-4z"/>
          
          </RouterLink>
        </div>
      </div>
    </header>

    <main class="pokedex-main-content">
      <RouterView />
    </main>

  </div>
</template>