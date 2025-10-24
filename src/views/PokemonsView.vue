<script setup>
import { RouterLink } from 'vue-router';
import { useGetData } from '@/composables/getData';
import { ref, watch } from 'vue';

const { data, getData, loading, error } = useGetData();
const searchTerm = ref(''); // Para el input de búsqueda

const baseUrl = 'https://pokeapi.co/api/v2/pokemon';

// Función para obtener los datos de Pokémon
const fetchPokemons = (url) => {
  getData(url);
};

// Cargar los primeros Pokémon al inicio
fetchPokemons(baseUrl);

// Opcional: Filtrado en el cliente (si la API no soporta búsqueda)
// Si la API soporta búsqueda, deberías modificar `getData` para incluir el `searchTerm`
const filteredPokemons = ref([]);

watch([data, searchTerm], () => {
  if (data.value && data.value.results) {
    let pokemons = data.value.results;
    if (searchTerm.value) {
      pokemons = pokemons.filter(poke => 
        poke.name.toLowerCase().includes(searchTerm.value.toLowerCase())
      );
    }
    // Para obtener los detalles de cada Pokémon y sus sprites (ej. para el número y la imagen)
    // Esto implicaría hacer una llamada adicional por CADA Pokémon, lo cual es ineficiente
    // para una lista larga. Un enfoque mejor sería que la API de paginación devuelva 
    // la URL de la imagen directamente o tener un endpoint que de una lista detallada.
    // Para simplificar, aquí solo mostramos el nombre y el número que se puede derivar de la URL.
    
    // Aquí simulamos cómo obtener el ID del Pokémon
    filteredPokemons.value = pokemons.map(poke => {
        const idMatch = poke.url.match(/\/(\d+)\/$/);
        const id = idMatch ? parseInt(idMatch[1]) : null;
        return {
            ...poke,
            id: id,
            // Ejemplo de sprite URL, necesitarías cargar estos individualmente
            // o que tu API lo provea. Para este prototipo, usaremos una imagen genérica
            // o tendrás que hacer una petición adicional por cada card.
            // Para el prototipo inicial, solo mostraremos el nombre y el ID.
            imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
        };
    });
  } else {
    filteredPokemons.value = [];
  }
}, { immediate: true });

// Paginación
const goToPrevious = () => {
  if (data.value && data.value.previous) {
    fetchPokemons(data.value.previous);
  }
};

const goToNext = () => {
  if (data.value && data.value.next) {
    fetchPokemons(data.value.next);
  }
};

// Función para obtener el color de fondo de la tarjeta basado en el tipo del Pokémon
// Esto requeriría una llamada adicional a la API para obtener el tipo de cada Pokémon.
// Por ahora, usaremos un color aleatorio o un mapeo básico por ID para simular.
const getCardBackgroundColor = (id) => {
  const colors = [
    '#90EE90', // Light Green
    '#ADD8E6', // Light Blue
    '#FFD700', // Gold
    '#FFA07A', // Light Salmon
    '#E6E6FA', // Lavender
    '#F08080', // Light Coral
    '#B0C4DE', // Light Steel Blue
  ];
  return colors[id % colors.length];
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
      <RouterLink 
        v-for="poke in filteredPokemons" 
        :key="poke.id" 
        :to="`/pokemons/${poke.name}`" 
        class="pokemon-card-link"
      >
        <div class="pokemon-card" :style="{ backgroundColor: getCardBackgroundColor(poke.id) }">
          <div class="card-image-wrapper">
            <img :src="poke.imageUrl" :alt="poke.name" class="pokemon-image">
          </div>
          <div class="card-info">
            <span class="pokemon-number">#{{ String(poke.id).padStart(3, '0') }}</span>
            <h3 class="pokemon-name">{{ poke.name }}</h3>
          </div>
        </div>
      </RouterLink>
    </div>

    <div class="pagination-controls">
      <button 
        class="pagination-button" 
        :disabled="!data.previous" 
        @click="goToPrevious"
      >
        &lt; Anterior
      </button>
      <span class="pagination-info">
        Página {{ data.previous ? (parseInt(data.previous.split('offset=')[1] / 20) + 2) : 1 }} de 50 </span>
      <button 
        class="pagination-button" 
        :disabled="!data.next" 
        @click="goToNext"
      >
        Siguiente &gt;
      </button>
    </div>
  </div>
</template>

<style scoped>
/* Contenedor principal de la vista de pokemons */
.pokemons-view-container {
  padding: 20px 0;
}

/* Barra de búsqueda */
.search-bar-container {
  margin-bottom: 30px;
}

.search-input-wrapper {
  position: relative;
  max-width: 600px; /* Centrar y limitar ancho como en el prototipo */
  margin: 0 auto;
}

.search-icon {
  position: absolute;
  left: 15px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--dark-gray);
  font-size: 1.2rem;
}

.search-input {
  width: 100%;
  padding: 12px 12px 12px 50px; /* Espacio para el icono */
  border: 1px solid var(--medium-gray);
  border-radius: var(--border-radius-base);
  font-size: 1rem;
  background-color: var(--input-bg);
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.05);
}

.search-input::placeholder {
  color: #888;
}

/* Estado de carga */
.loading-state {
  text-align: center;
  font-size: 1.2rem;
  color: var(--dark-gray);
  margin-top: 50px;
}

/* Grid de Pokémon */
.pokemon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); /* 150px min, flexible */
  gap: 20px;
  margin-top: 20px;
}

/* Tarjeta de Pokémon */
.pokemon-card-link {
  text-decoration: none;
  color: inherit;
}

.pokemon-card {
  background-color: var(--card-bg);
  border-radius: var(--border-radius-base);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 15px;
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
  min-height: 200px; /* Asegura un alto mínimo para consistencia */
}

.pokemon-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.card-image-wrapper {
  background-color: rgba(255, 255, 255, 0.6); /* Fondo translúcido para la imagen */
  border-radius: 50%;
  padding: 5px;
  margin-bottom: 10px;
  width: 90px; /* Tamaño del círculo de la imagen */
  height: 90px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.pokemon-image {
  width: 80px; /* Ajusta el tamaño de la imagen dentro del círculo */
  height: 80px;
  object-fit: contain;
}

.card-info {
  text-align: center;
  width: 100%;
}

.pokemon-number {
  font-size: 0.85rem;
  color: var(--dark-gray);
  margin-bottom: 5px;
  display: block;
  opacity: 0.7;
}

.pokemon-name {
  font-size: 1.1rem;
  font-weight: bold;
  color: var(--text-color);
  margin: 0;
  text-transform: capitalize; /* Capitaliza el nombre del Pokémon */
}

/* Controles de paginación */
.pagination-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 30px;
  gap: 15px;
}

.pagination-button {
  background-color: var(--primary-red);
  color: var(--white);
  border: none;
  border-radius: var(--border-radius-base);
  padding: 10px 20px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.2s ease-in-out;
}

.pagination-button:hover:not(:disabled) {
  background-color: var(--dark-red);
}

.pagination-button:disabled {
  background-color: var(--medium-gray);
  cursor: not-allowed;
}

.pagination-info {
  font-size: 1rem;
  color: var(--dark-gray);
}
</style>