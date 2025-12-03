<script setup>
import { RouterLink } from 'vue-router';
import { useGetData } from '@/composables/getData';
import { useFavoritosStore } from '@/store/favoritos'; 
import { ref, watch, computed } from 'vue'; // Importar 'computed' es buena práctica

// Extraemos 'data', 'loading', 'error' y, crucialmente, 'next' y 'previous'
const { data, getData, loading, error, next, previous } = useGetData();
const searchTerm = ref(''); 

const baseUrl = 'https://pokeapi.co/api/v2/pokemon';

// Instancia del store e importación de funciones: findpoke, add y remove
const useFavoritos = useFavoritosStore();
const { findpoke, add, remove } = useFavoritos;

// Bandera para saber si ya cargamos la lista completa para el filtrado
const fullListLoaded = ref(false);

// Función para obtener los datos de Pokémon
const fetchPokemons = (url, isFullLoad = false) => {
    getData(url);
    if (isFullLoad) {
        // Marcamos la bandera solo si la carga fue para obtener la lista completa
        fullListLoaded.value = true; 
    } else {
        // Si no es una carga completa (es paginación), limpiamos el estado de carga completa
        fullListLoaded.value = false;
        // Limpiamos la búsqueda al cambiar de página
        searchTerm.value = '';
    }
};

// Cargar los primeros Pokémon al inicio
fetchPokemons(baseUrl); 


// *********************************************************************************
// LÓGICA DE FILTRADO Y BÚSQUEDA MODIFICADA
// *********************************************************************************
const filteredPokemons = ref([]);

watch([data, searchTerm], () => {
    
    // 1. SI HAY UN TÉRMINO DE BÚSQUEDA Y LA LISTA COMPLETA NO HA SIDO CARGADA:
    if (searchTerm.value && !fullListLoaded.value) {
        // Dispara la carga de TODA la lista (limit=1302) para poder filtrar en ella
        const fullUrl = `${baseUrl}?limit=1302`;
        if (data.value && data.value.results && data.value.results.length === 20) {
            // Solo si estamos en una página paginada, cargamos la lista completa.
            fetchPokemons(fullUrl, true);
        }
        // Nota: El filtro real se aplicará cuando 'data' se actualice con la lista completa.
        return; 
    }

    // 2. LÓGICA DE FILTRADO
    if (data.value && data.value.results) {
        let pokemons = data.value.results;
        
        // Aplicar el filtro si hay término de búsqueda
        if (searchTerm.value) {
            pokemons = pokemons.filter(poke => 
                poke.name.toLowerCase().includes(searchTerm.value.toLowerCase())
            );
        }
        
        // Mapear y obtener la información de la tarjeta (ID e Imagen)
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


// Colores base para un fondo sutil de las tarjetas 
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
        remove(poke.id); 
    } else {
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
    
    <div v-else-if="loading && searchTerm" class="loading-state">
        Buscando en toda la Pokédex...
    </div>
    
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

    <div 
        class="pagination-controls"
        v-if="!searchTerm && !fullListLoaded"
    >
        <button 
            class="btn btn-secondary" 
            :disabled="!previous" 
            @click="fetchPokemons(previous)">
            ← Anterior
        </button>
        <button 
            class="btn btn-primary" 
            :disabled="!next" 
            @click="fetchPokemons(next)">
            Siguiente →
        </button>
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

/* Estilos para la paginación */
.pagination-controls {
    display: flex;
    justify-content: center;
    gap: 30px;
    margin-top: 40px;
}

.pagination-controls button {
    padding: 10px 20px;
    font-size: 1rem;
    font-weight: bold;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.3s;
}

.btn-secondary {
    background-color: var(--medium-gray);
    color: var(--color-text);
    border: 1px solid var(--medium-gray);
}

.btn-secondary:hover:not(:disabled) {
    background-color: #5a6268;
}

.btn-primary {
    /* Usando el color principal del tema Pokémon (rojo) */
    background-color: var(--primary-red); 
    color: var(--white);
    border: 1px solid var(--primary-red);
}

.btn-primary:hover:not(:disabled) {
    background-color: #c0392b; 
}

button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}
</style>