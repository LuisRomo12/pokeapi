<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="app-container">
    
    <header class="pokedex-header">
      <div class="header-content">
        <RouterLink to="/" class="header-logo-link">
          <img src="" alt="Pokeball Logo" class="pokeball-logo">
          <h1>Pokédex Digital</h1>
        </RouterLink>
        
        <RouterLink to="/favoritos" class="favorites-button">
            <svg class="heart-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.11C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
        </RouterLink>
      </div>
    </header>

    <main class="pokedex-main-content">
      <RouterView />
    </main>

  </div>
</template>

<style>
/* ... Estilos Globales de la respuesta anterior ... */
:root {
  --primary-red: #d90000;
  --dark-red: #a30000;
  --white: #ffffff;
  --light-gray: #f0f0f0;
  --medium-gray: #e0e0e0;
  --dark-gray: #333333;
  --text-color: #333333;
  --input-bg: #f8f8f8;
  --border-radius-base: 8px;
  --card-bg: #ffffff;
}

body {
  margin: 0;
  font-family: 'Arial', sans-serif;
  background-color: var(--light-gray);
}

#app {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  box-sizing: border-box;
}

.app-container {
  background-color: var(--white);
  border-radius: var(--border-radius-base);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* Header */
.pokedex-header {
  background-color: var(--primary-red);
  padding: 15px 30px;
  border-top-left-radius: var(--border-radius-base);
  border-top-right-radius: var(--border-radius-base);
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between; /* Añadido para separar el logo del botón de favoritos */
}

.header-logo-link {
  display: flex;
  align-items: center;
  text-decoration: none;
  color: var(--white);
}

.pokeball-logo {
  /* Usamos el logo de Charmander original como pokeball */
  width: 32px;
  height: 32px;
  margin-right: 10px;
}

.pokedex-header h1 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: bold;
}

/* NUEVO: Estilo para el botón/icono de Favoritos */
.favorites-button {
    color: var(--white);
    text-decoration: none;
    display: flex;
    align-items: center;
    padding: 5px;
    border-radius: 50%;
    transition: background-color 0.2s;
}

.favorites-button:hover {
    background-color: var(--dark-red);
}

.heart-icon {
    width: 28px;
    height: 28px;
    color: var(--white); /* Color del corazón */
}


/* Contenido principal */
.pokedex-main-content {
  padding: 20px 30px;
  background-color: var(--white);
  flex-grow: 1;
}

/* Opcional: Ocultar la navegación de enlaces que ya no se usa */
nav {
  display: none;
}
</style>