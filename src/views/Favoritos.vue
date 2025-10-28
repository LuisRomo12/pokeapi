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
/* ... (Estilos de h1, empty-state se mantienen) ... */

/* Grid de Pokémon */
.pokemon-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); /* Consistente con PokemonsView */
    gap: 25px; 
    margin-top: 20px;
}

.pokemon-card-wrapper {
    position: relative;
}

/* Tarjeta de Pokémon - Estilo Rediseñado para consistencia */
.pokemon-card {
    /* Mantenemos el fondo de color de tipo, pero mejoramos la caja */
    border-radius: var(--border-radius-base); 
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px 15px; 
    transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
    min-height: 220px;
    position: relative;
}

.pokemon-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.card-link-content {
    /* ... (se mantiene) ... */
    padding-top: 0;
}

.card-image-wrapper {
    /* Eliminamos el fondo de imagen */
    padding: 0;
    margin-bottom: 10px;
    width: 100px;
    height: 100px;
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

.card-info {
    text-align: center;
    width: 100%;
}

.pokemon-number {
    font-size: 0.95rem;
    font-weight: bold;
    color: var(--white); /* Cambiado a blanco para contrastar con el fondo de color */
    opacity: 0.8;
    margin-bottom: 5px;
    display: block;
    text-align: right; /* Alineación a la derecha en favoritos */
    width: 100%;
    margin-top: -10px; /* Subir un poco el número */
    padding-right: 10px;
}

.pokemon-name {
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--white); /* Cambiado a blanco */
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
    margin: 0;
    text-transform: capitalize;
}

/* Estilo del botón de Eliminar - Rediseñado */
.remove-button {
    position: absolute;
    top: 15px;
    right: 15px;
    width: 28px;
    height: 28px;
    background-color: var(--white); 
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.2s, transform 0.2s;
    z-index: 5;
    padding: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.remove-button:hover {
    background-color: var(--dark-red);
    transform: scale(1.1);
}

.remove-button svg {
    width: 100%;
    height: 100%;
    fill: var(--primary-red);
}

.remove-button:hover svg {
    fill: var(--white);
}

.pokemon-type-display {
    font-size: 0.85rem;
    color: white;
    background-color: rgba(0, 0, 0, 0.2);
    padding: 4px 10px;
    border-radius: 50px;
    margin-top: 8px;
    font-weight: bold;
}
</style>