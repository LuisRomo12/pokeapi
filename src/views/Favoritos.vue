<script setup>
import { useFavoritosStore } from '@/store/favoritos';
import { storeToRefs } from 'pinia';
import { RouterLink } from 'vue-router';
import { computed } from 'vue';

const useFavoritos = useFavoritosStore();
// Obtenemos la lista de favoritos y la función remove
const { favoritos } = storeToRefs(useFavoritos);
const { remove } = useFavoritos;

// Mapa de colores basado en los tipos de Pokémon (usado en PokeView)
const typeColors = {
    grass: '#7ac74c', 
    poison: '#a33ea1',
    fire: '#ee8130',
    water: '#6390f0',
    bug: '#a6b91a',
    normal: '#a8a77a',
    electric: '#f7d02c',
    fairy: '#d685ad',
    fighting: '#c22e28',
    flying: '#a98ff3',
    ground: '#e2bf65',
    rock: '#b6a136',
    steel: '#b7b7ce',
    ice: '#96d9d6',
    ghost: '#735797',
    psychic: '#f95587',
    dragon: '#6f35fc',
    dark: '#705746',
    default: '#cccccc' 
};

// Función auxiliar para obtener el primer tipo del Pokémon o un valor por defecto
const getPokemonType = (poke) => {
    // Si el objeto 'poke' guardado tiene la estructura completa de la API, busca el primer tipo.
    if (poke.types && poke.types.length > 0) {
        return poke.types[0].type.name;
    }
    // Si la estructura guardada en el store solo tiene 'name' e 'id', usa un tipo genérico.
    return 'default'; 
};

// Propiedad computada para mejorar la visualización de los datos
const enhancedFavoritos = computed(() => {
    return favoritos.value.map(poke => {
        const id = poke.id;
        const type = getPokemonType(poke);
        return {
            ...poke,
            idFormatted: String(id).padStart(3, '0'),
            imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
            backgroundColor: typeColors[type] || typeColors.default,
        };
    });
});

const removeFavorite = (id) => {
    remove(id);
};

</script>

<template>
    <div class="favoritos-view-container">
        <h1>Pokémon Favoritos</h1>
        
        <div v-if="enhancedFavoritos.length === 0" class="empty-state">
            <p>Aún no has agregado ningún Pokémon a favoritos.</p>
            <RouterLink to="/pokemons" class="btn btn-primary go-to-pokedex">Ir a la Pokédex</RouterLink>
        </div>

        <div v-else class="pokemon-grid">
            <div 
                v-for="poke in enhancedFavoritos" 
                :key="poke.id" 
                class="pokemon-card-wrapper"
            >
                <div class="pokemon-card" :style="{ backgroundColor: poke.backgroundColor }">
                    
                    <button class="remove-button" @click="removeFavorite(poke.id)">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2zm4.71 13.29c.39.39.39 1.02 0 1.41l-.71.71c-.39.39-1.02.39-1.41 0L12 14.41l-2.59 2.59c-.39.39-1.02.39-1.41 0l-.71-.71c-.39-.39-.39-1.02 0-1.41L10.59 12L8 9.41c-.39-.39-.39-1.02 0-1.41l.71-.71c.39-.39 1.02-.39 1.41 0L12 9.59l2.59-2.59c.39-.39 1.02-.39 1.41 0l.71.71c.39.39.39 1.02 0 1.41L13.41 12l2.3 2.29z" fill="#FFF"/></svg>
                    </button>

                    <RouterLink :to="`/pokemons/${poke.name}`" class="card-link-content">
                        <div class="card-image-wrapper">
                            <img :src="poke.imageUrl" :alt="poke.name" class="pokemon-image">
                        </div>
                        <div class="card-info">
                            <span class="pokemon-number">#{{ poke.idFormatted }}</span>
                            <h3 class="pokemon-name">{{ poke.name }}</h3>
                            <span class="pokemon-type-display">{{ type }}</span>
                        </div>
                    </RouterLink>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
/* Contenedor de la Vista de Favoritos */
.favoritos-view-container {
    padding: 20px 0;
}

.favoritos-view-container h1 {
    text-align: center;
    margin-bottom: 30px;
    color: var(--dark-gray);
    font-size: 2rem;
}

/* Estado Vacío */
.empty-state {
    text-align: center;
    padding: 50px 20px;
    border: 1px dashed var(--medium-gray);
    border-radius: var(--border-radius-base);
    margin-top: 50px;
}

.empty-state p {
    font-size: 1.2rem;
    color: #666;
}

.go-to-pokedex {
    margin-top: 15px;
    background-color: var(--primary-red);
    border-color: var(--primary-red);
}

.go-to-pokedex:hover {
    background-color: var(--dark-red);
    border-color: var(--dark-red);
}

/* Grid de Pokémon (Reutiliza el estilo de PokemonsView) */
.pokemon-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 20px;
    margin-top: 20px;
}

.pokemon-card-wrapper {
    position: relative;
}

/* Tarjeta de Pokémon */
.pokemon-card {
    background-color: var(--card-bg);
    border-radius: var(--border-radius-base);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 15px;
    transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
    min-height: 200px;
    position: relative;
}

.pokemon-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.card-link-content {
    /* El link de la tarjeta cubre el contenido principal */
    text-decoration: none;
    color: inherit;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    padding-top: 10px; /* Separación del botón de eliminar */
}

.card-image-wrapper {
    background-color: rgba(255, 255, 255, 0.6);
    border-radius: 50%;
    padding: 5px;
    margin-bottom: 10px;
    width: 90px;
    height: 90px;
    display: flex;
    justify-content: center;
    align-items: center;
}

.pokemon-image {
    width: 80px;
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
    text-transform: capitalize;
}

.pokemon-type-display {
    font-size: 0.75rem;
    color: white;
    background-color: rgba(0, 0, 0, 0.1);
    padding: 2px 8px;
    border-radius: 4px;
    margin-top: 5px;
    text-transform: capitalize;
}

/* Estilo del botón de Eliminar */
.remove-button {
    position: absolute;
    top: 5px;
    right: 5px;
    width: 28px;
    height: 28px;
    background-color: rgba(255, 255, 255, 0.8);
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.2s;
    z-index: 5;
    padding: 5px;
}

.remove-button:hover {
    background-color: var(--primary-red);
}

.remove-button svg {
    width: 100%;
    height: 100%;
    fill: var(--dark-gray);
}

.remove-button:hover svg {
    fill: var(--white);
}

/* Nota: Las variables CSS como --dark-gray, --primary-red, etc., deben estar definidas en App.vue o main.css. */
</style>