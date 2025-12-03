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
            type: type, // Añadir el nombre del tipo para mostrarlo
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
                    
                    <button class="remove-button" @click="removeFavorite(poke.id)" title="Eliminar de Favoritos">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2zm4.71 13.29c.39.39.39 1.02 0 1.41l-.71.71c-.39.39-1.02.39-1.41 0L12 14.41l-2.59 2.59c-.39.39-1.02.39-1.41 0l-.71-.71c-.39-.39-.39-1.02 0-1.41L10.59 12L8 9.41c-.39-.39-.39-1.02 0-1.41l.71-.71c.39-.39 1.02-.39 1.41 0L12 9.59l2.59-2.59c.39-.39 1.02-.39 1.41 0l.71.71c.39.39.39 1.02 0 1.41L13.41 12l2.3 2.29z" fill="#FFF"/></svg>
                    </button>

                    <RouterLink :to="`/pokemons/${poke.name}`" class="card-link-content">
                        <div class="card-image-wrapper">
                            <img :src="poke.imageUrl" :alt="poke.name" class="pokemon-image">
                        </div>
                        <div class="card-info">
                            <span class="pokemon-number">#{{ poke.idFormatted }}</span>
                            <h3 class="pokemon-name">{{ poke.name }}</h3>
                            <span class="pokemon-type-display">{{ poke.type }}</span>
                        </div>
                    </RouterLink>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.favoritos-view-container {
    padding: 20px 0;
}
h1 {
    text-align: center;
    color: var(--primary-red);
    margin-bottom: 30px;
}
.empty-state {
    text-align: center;
    padding: 50px;
    background: var(--color-background-soft);
    border-radius: var(--border-radius-base);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
}
.empty-state p {
    font-size: 1.1rem;
    color: var(--dark-gray);
    margin-bottom: 20px;
}
.go-to-pokedex {
    padding: 10px 25px;
    background-color: var(--primary-red);
    color: var(--white);
    border: none;
    border-radius: 6px;
    font-size: 1rem;
    font-weight: bold;
    cursor: pointer;
    text-decoration: none;
    transition: background-color 0.3s;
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

/* Tarjeta de Pokémon - Estilo Mejorado */
.pokemon-card {
    border-radius: var(--border-radius-base); 
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2); /* Sombra más fuerte */
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 25px 15px 20px 15px; /* Más padding vertical */
    transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
    min-height: 220px;
    position: relative;
    color: var(--white); 
    border: 2px solid rgba(255, 255, 255, 0.3); /* Borde para definición */
}

.pokemon-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3);
}

.card-link-content {
    text-decoration: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
}

/* Contenedor de Imagen Circular */
.card-image-wrapper {
    padding: 0;
    margin-bottom: 5px; 
    width: 110px; /* Un poco más grande */
    height: 110px;
    background-color: rgba(255, 255, 255, 0.2); /* Fondo sutil */
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: background-color 0.3s;
}

.pokemon-card:hover .card-image-wrapper {
    background-color: rgba(255, 255, 255, 0.3);
}

.pokemon-image {
    width: 100px;
    height: 100px;
    object-fit: contain;
    filter: drop-shadow(0 4px 5px rgba(0, 0, 0, 0.4)); /* Sombra para la imagen */
    transition: transform 0.3s ease;
}

.pokemon-card:hover .pokemon-image {
    transform: scale(1.05); 
}

.card-info {
    text-align: center;
    width: 100%;
    margin-top: 10px;
}

.pokemon-number {
    font-size: 1rem;
    font-weight: bold;
    color: var(--white);
    opacity: 0.9; 
    margin-bottom: 2px;
    display: block;
    text-align: center; /* Centramos el número */
    width: 100%;
    margin-top: -10px; 
    padding-right: 0;
}

.pokemon-name {
    font-size: 1.4rem; 
    font-weight: 800; /* Más audaz */
    color: var(--white); 
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.4); /* Sombra de texto para contraste */
    margin: 0;
    text-transform: capitalize;
}

/* Estilo del botón de Eliminar - Mejorado para UX */
.remove-button {
    position: absolute;
    top: 10px;
    right: 10px;
    width: 32px;
    height: 32px;
    background-color: rgba(255, 255, 255, 0.9); /* Blanco semitransparente */
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.2s, transform 0.2s;
    z-index: 5;
    padding: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
}

.remove-button:hover {
    background-color: #C0392B; /* Rojo fuerte en hover */
    transform: scale(1.1);
}

.remove-button svg {
    width: 80%; 
    height: 80%;
    fill: var(--primary-red); 
    transition: fill 0.2s;
}

.remove-button:hover svg {
    fill: var(--white); /* Icono blanco en hover */
}

.pokemon-type-display {
    font-size: 0.85rem;
    color: white;
    background-color: rgba(0, 0, 0, 0.3); 
    padding: 4px 12px;
    border-radius: 50px;
    margin-top: 10px;
    font-weight: 600;
    text-transform: capitalize;
}
</style>