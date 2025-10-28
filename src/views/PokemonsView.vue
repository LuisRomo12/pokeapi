<script setup>
import { RouterLink } from 'vue-router';
import { useGetData } from '@/composables/getData';
import { useFavoritosStore } from '@/store/favoritos'; 
import { ref, watch } from 'vue';

const { data, getData, loading, error } = useGetData();
const searchTerm = ref(''); 

const baseUrl = 'https://pokeapi.co/api/v2/pokemon';

// Instancia del store e importación de funciones: findpoke, add y remove
const useFavoritos = useFavoritosStore();
const { findpoke, add, remove } = useFavoritos; // <--- AGREGADO: add y remove


// Función para obtener los datos de Pokémon
const fetchPokemons = (url) => {
    getData(url);
};

// Cargar los primeros Pokémon al inicio
fetchPokemons(baseUrl);

// Opcional: Filtrado en el cliente 
const filteredPokemons = ref([]);

watch([data, searchTerm], () => {
  if (data.value && data.value.results) {
    let pokemons = data.value.results;
    if (searchTerm.value) {
      pokemons = pokemons.filter(poke => 
        poke.name.toLowerCase().includes(searchTerm.value.toLowerCase())
      );
    }
    // Aquí simulamos cómo obtener el ID del Pokémon
    filteredPokemons.value = pokemons.map(poke => {
        const idMatch = poke.url.match(/\/(\d+)\/$/);
        const id = idMatch ? parseInt(idMatch[1]) : null;
        return {
            ...poke,
            id: id,
            imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
        };
    });
  } else {
    filteredPokemons.value = [];
  }
}, { immediate: true });


// Colores base para un fondo sutil de las tarjetas (NUEVOS COLORES MÁS SUAVES)
const listColors = [
    '#E6F4E6', // Light Green
    '#E0F2FF', // Light Blue
    '#FFF8E1', // Light Yellow
    '#FEEEEE', // Light Red
    '#F7E6FF', // Light Purple
    '#F5F5F5', // Default Light Gray
];

// Función para obtener el color de fondo de la tarjeta basado en el ID
const getCardBackgroundColor = (id) => {
    return listColors[id % listColors.length];
};

// NUEVA FUNCIÓN: Alternar estado de favorito
const toggleFavorite = (poke) => {
    if (findpoke(poke.name)) {
        remove(poke.id); // Si ya es favorito, lo quitamos por ID
    } else {
        // Si no es favorito, lo añadimos. 'poke' contiene name, url, id, imageUrl.
        add(poke); 
    }
};
</script>

<template>
  <div class="pokemons-view-container">
    <div class="search-bar-container">
      <div class="search-input-wrapper">
        <span class="search-icon">🔍</span>
        <input 
          type="text" 
          placeholder="Buscar por nombre o número..." 
          v-model="searchTerm"
          class="search-input"
        >
      </div>
    </div>

    <div class="alert alert-danger" v-if="error">{{ error }}</div>
    <div v-else-if="loading" class="loading-state">Cargando Pokemons...</div>
    <div v-else class="pokemon-grid">
      
      <div 
        v-for="poke in filteredPokemons" 
        :key="poke.id" 
        class="pokemon-card-wrapper"
      >
        <RouterLink 
          :to="`/pokemons/${poke.name}`" 
          class="pokemon-card-link"
        >
          <div class="pokemon-card" :style="{ backgroundColor: getCardBackgroundColor(poke.id) }">
            
            <div class="card-info-top">
                <span class="pokemon-number">#{{ String(poke.id).padStart(3, '0') }}</span>
            </div>

            <div class="card-image-wrapper">
              <img :src="poke.imageUrl" :alt="poke.name" class="pokemon-image">
            </div>
            
            <div class="card-info-bottom">
              <h3 class="pokemon-name">{{ poke.name }}</h3>
              </div>
          </div>
        </RouterLink>

        <button 
            class="favorite-button" 
            :class="{ 'is-favorite': findpoke(poke.name) }" 
            title="Añadir a Favoritos"
            @click="toggleFavorite(poke)" >
            <svg class="heart-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.11C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
        </button>
      </div>

    </div>

    <div class="pagination-controls">
      </div>
  </div>
</template>

<style scoped>
/* Contenedor principal de la vista de pokemons */
.pokemons-view-container {
  padding: 20px 0;
}

/* Barra de búsqueda - Estilo Rediseñado */
.search-bar-container {
  margin-bottom: 40px;
}

.search-input-wrapper {
  position: relative;
  max-width: 700px;
  margin: 0 auto;
}

.search-icon {
  position: absolute;
  left: 20px; 
  top: 50%;
  transform: translateY(-50%);
  color: var(--dark-gray);
  font-size: 1.4rem; 
}

.search-input {
  width: 100%;
  padding: 15px 15px 15px 60px; 
  border: 2px solid var(--medium-gray); 
  border-radius: 50px; /* Totalmente redondeado */
  font-size: 1.1rem;
  background-color: var(--card-bg); 
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  transition: border-color 0.3s;
}

.search-input:focus {
  border-color: var(--primary-red);
  outline: none;
}

/* Grid de Pokémon */
.pokemon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); 
  gap: 25px; 
  margin-top: 20px;
}

.pokemon-card-wrapper {
    position: relative;
}

/* Tarjeta de Pokémon - Estilo Rediseñado */
.pokemon-card-link {
  text-decoration: none;
  color: inherit;
  display: block; 
}

.pokemon-card {
  border-radius: var(--border-radius-base); 
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1); 
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 15px;
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
  min-height: 220px; 
  border: 1px solid rgba(0, 0, 0, 0.05); 
  position: relative;
  z-index: 1; 
}

.pokemon-card:hover {
  transform: translateY(-8px); 
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.card-info-top {
    width: 100%;
    text-align: right; 
}

.pokemon-number {
  font-size: 0.95rem;
  font-weight: bold;
  color: var(--dark-gray);
  opacity: 0.5; 
  margin-bottom: 5px;
  display: block;
  text-align: left; 
}

.card-image-wrapper {
    padding: 0;
    margin-bottom: 10px;
    width: 100px;
    height: 100px;
    display: flex;
    justify-content: center;
    align-items: center;
}

.pokemon-image {
  width: 90px;
  height: 90px;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.pokemon-card:hover .pokemon-image {
    transform: scale(1.1); 
}

.card-info-bottom {
  text-align: center;
  width: 100%;
}

.pokemon-name {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-color);
  margin: 0;
  text-transform: capitalize;
}

/* Botón de Favoritos (Corazón) */
.favorite-button {
    position: absolute;
    top: 15px;
    right: 15px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 5px;
    transition: transform 0.1s, color 0.2s;
    z-index: 2; 
}

.favorite-button .heart-icon {
    width: 24px;
    height: 24px;
    color: var(--medium-gray); 
}

.favorite-button.is-favorite .heart-icon {
    color: var(--primary-red); 
}

.favorite-button:hover {
    transform: scale(1.1);
}

/* ... (Controles de paginación se mantienen) ... */
</style>

