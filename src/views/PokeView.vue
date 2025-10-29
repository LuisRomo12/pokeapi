<script setup>
import { useRoute, useRouter } from 'vue-router';
import { useGetData } from '@/composables/getData';
import { useFavoritosStore } from '@/store/favoritos';
import { ref, watch, computed } from 'vue';

const route = useRoute();
const router = useRouter();
const useFavoritos = useFavoritosStore();

const { add, findpoke } = useFavoritos;
// Composable para obtener los datos básicos del Pokémon (nombre, sprites, peso, altura)
const { getData, data, loading, error } = useGetData();
// Composable para obtener los datos de la especie (para la descripción/flavor text)
const { getData: getSpeciesData, data: speciesData, loading: speciesLoading } = useGetData();

// Estado de la pestaña activa para simular la navegación
const activeTab = ref('about'); // 'about', 'stats', 'abilities'

// Función para volver a la lista de Pokémons
const back = () => {
    router.push('/pokemons');
}

// Mapa de colores basado en los tipos de Pokémon para el fondo de la card de detalle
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

// --- Lógica de Obtención de Datos ---

// 1. Obtener los datos del Pokémon
getData(`https://pokeapi.co/api/v2/pokemon/${route.params.name}`);

// 2. Usar un watcher para, una vez que se tengan los datos del Pokémon, 
//    obtener los datos de la especie (que contiene la descripción)
watch(data, (newPokemonData) => {
    if (newPokemonData && newPokemonData.species) {
        getSpeciesData(newPokemonData.species.url);
    }
}, { immediate: true });

// 3. Propiedades computadas para simplificar el acceso a la información en el template
const pokemonId = computed(() => data.value ? String(data.value.id).padStart(3, '0') : '...');
const pokemonTypes = computed(() => data.value ? data.value.types.map(t => t.type.name) : []);
const pokemonColor = computed(() => typeColors[pokemonTypes.value[0]] || typeColors.default);
const pokemonDescription = computed(() => {
    if (!speciesData.value || !speciesData.value.flavor_text_entries) return 'Descripción no disponible.';
    
    // Busca la primera descripción en español (es)
    const entry = speciesData.value.flavor_text_entries.find(
        (e) => e.language.name === 'es'
    );
    return entry ? entry.flavor_text.replace(/[\n\f]/g, ' ') : 'Descripción no encontrada en español.';
});

const pokemonHeight = computed(() => data.value ? `${data.value.height / 10} m` : '...');
const pokemonWeight = computed(() => data.value ? `${data.value.weight / 10} kg` : '...');


// Añadir después de pokemonWeight:
const pokemonStats = computed(() => {
    if (!data.value || !data.value.stats) return [];
    // Mapea y formatea los nombres de las estadísticas (ej: 'hp' o 'speed')
    return data.value.stats.map(s => ({
        name: s.stat.name.replace('-', ' ').toUpperCase(),
        base_stat: s.base_stat
    }));
});

const pokemonAbilities = computed(() => {
    if (!data.value || !data.value.abilities) return [];
    // Mapea las habilidades y etiqueta las ocultas
    return data.value.abilities.map(a => ({
        name: a.ability.name.replace('-', ' ').toUpperCase(),
        is_hidden: a.is_hidden
    }));
});

</script>

<template>
    <div class="poke-view-backdrop">
        <div class="pokemon-detail-modal">
            
            <div class="modal-header-section" :style="{ backgroundColor: pokemonColor }">
                
                <button class="close-button" @click="back">×</button>

                <div class="header-info">
                    <p class="pokemon-id" v-if="!loading && data">#{{ pokemonId }}</p>
                    <h2 class="pokemon-name" v-if="!loading && data">{{ data.name }}</h2>
                    <p v-if="loading">Cargando...</p>
                    
                    <div class="pokemon-types">
                        <span 
                            v-for="type in pokemonTypes" 
                            :key="type" 
                            class="type-tag" 
                            :style="{ backgroundColor: typeColors[type] }"
                        >
                            {{ type }}
                        </span>
                    </div>

                    <div class="pokemon-stats-summary">
                        <div class="stat-item">
                            <span>⚖️ {{ pokemonWeight }}</span>
                        </div>
                        <div class="stat-item">
                            <span>📏 {{ pokemonHeight }}</span>
                        </div>
                    </div>
                </div>

                <div class="header-image">
                    <img v-if="data && data.sprites" :src="data.sprites.front_default" :alt="data.name">
                </div>
            </div>

<div class="modal-content-section">
    
    <div class="tabs-nav">
        <button :class="{ 'active-tab': activeTab === 'about' }" @click="activeTab = 'about'">Acerca de</button>
        <button :class="{ 'active-tab': activeTab === 'stats' }" @click="activeTab = 'stats'">Estadísticas</button>
        <button :class="{ 'active-tab': activeTab === 'abilities' }" @click="activeTab = 'abilities'">Habilidades</button>
    </div>

    <div class="tab-panel">
        
        <div v-if="activeTab === 'about'" class="about-content">
            <h4>Descripción</h4>
            <p v-if="speciesLoading">Cargando descripción...</p>
            <p v-else-if="error">Error al cargar la descripción.</p>
            <p v-else>{{ pokemonDescription }}</p>

            <div class="favorite-action">
                <button 
                    class="btn btn-sm" 
                    :class="findpoke(data?.name) ? 'btn-secondary' : 'btn-danger'"
                    :disabled="findpoke(data?.name)" 
                    @click="data ? add(data) : null"
                >
                    {{ findpoke(data?.name) ? 'Ya es Favorito' : 'Añadir a Favoritos' }}
                </button>
            </div>
        </div>

        <div v-if="activeTab === 'stats'" class="stats-content">
            <h4>Estadísticas Base</h4>
            <div v-if="!loading && pokemonStats.length > 0">
                <div class="stat-bar-item" v-for="stat in pokemonStats" :key="stat.name">
                    <span class="stat-name">{{ stat.name }}</span>
                    <span class="stat-value">{{ stat.base_stat }}</span>
                    <div class="stat-bar">
                        <div 
                            class="stat-fill" 
                            :style="{ width: `${(stat.base_stat / 255) * 100}%`, backgroundColor: pokemonColor }"
                        ></div>
                    </div>
                </div>
                <p class="max-stat-note">Máximo de estadística base: 255.</p>
            </div>
            <p v-else-if="loading">Cargando estadísticas...</p>
            <p v-else>Estadísticas no disponibles.</p>
        </div>

        <div v-if="activeTab === 'abilities'" class="abilities-content">
            <h4>Habilidades</h4>
            <div v-if="!loading && pokemonAbilities.length > 0">
                <span 
                    v-for="ability in pokemonAbilities" 
                    :key="ability.name" 
                    class="ability-tag"
                    :class="{ 'hidden-ability': ability.is_hidden }"
                    :style="{ backgroundColor: pokemonColor, color: ability.is_hidden ? '#333' : 'white' }"
                >
                    {{ ability.name }} 
                    <span v-if="ability.is_hidden" class="hidden-label">(Oculta)</span>
                </span>
            </div>
            <p v-else-if="loading">Cargando habilidades...</p>
            <p v-else>Habilidades no disponibles.</p>
        </div>
    </div>
</div>

        </div>
    </div>
</template>

<style scoped>
/* Estilos para el fondo de la vista de detalle */
.poke-view-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5); /* Oscurece el fondo */
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
}

/* Contenedor principal del modal/tarjeta de detalle */
.pokemon-detail-modal {
    background: white;
    width: 90%;
    max-width: 600px; /* Tamaño del modal similar al prototipo */
    border-radius: 15px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    overflow: hidden;
    position: relative;
}

/* Sección superior (roja/color de tipo) */
.modal-header-section {
    position: relative;
    padding: 20px;
    padding-bottom: 0;
    color: white;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    height: 250px; /* Altura fija para replicar el prototipo */
}

.close-button {
    position: absolute;
    top: 10px;
    right: 15px;
    background: none;
    border: none;
    color: white;
    font-size: 2rem;
    font-weight: bold;
    cursor: pointer;
    line-height: 1;
    z-index: 10;
}

.header-info {
    flex-grow: 1;
    z-index: 5;
    padding-top: 10px;
}

.pokemon-id {
    font-size: 1.2rem;
    font-weight: bold;
    opacity: 0.8;
    margin: 0 0 5px 0;
    text-transform: capitalize;
}

.pokemon-name {
    font-size: 2.2rem;
    font-weight: bold;
    margin: 0 0 10px 0;
    text-transform: capitalize;
}

.pokemon-types {
    display: flex;
    gap: 10px;
    margin-bottom: 15px;
}

.type-tag {
    background-color: rgba(255, 255, 255, 0.2);
    color: white;
    padding: 4px 10px;
    border-radius: 50px;
    font-size: 0.8rem;
    font-weight: bold;
    text-transform: capitalize;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}

.pokemon-stats-summary {
    display: flex;
    gap: 30px;
    margin-top: 10px;
    font-size: 1rem;
    font-weight: 500;
}

.stat-item {
    display: flex;
    align-items: center;
}
/* Imagen */
.header-image {
    position: absolute;
    right: 10px;
    bottom: 0;
    width: 200px;
    height: 200px;
}

.header-image img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    filter: drop-shadow(0 5px 10px rgba(0, 0, 0, 0.3));
}


/* Sección inferior (Tabs) */
.modal-content-section {
    background: white;
    padding: 0 30px 20px 30px;
    border-bottom-left-radius: 15px;
    border-bottom-right-radius: 15px;
}

.tabs-nav {
    display: flex;
    justify-content: space-around;
    border-bottom: 1px solid var(--light-gray);
    margin-bottom: 20px;
}

.tabs-nav button {
    background: none;
    border: none;
    padding: 15px 10px;
    font-size: 1rem;
    font-weight: 600;
    color: #666;
    cursor: pointer;
    border-bottom: 3px solid transparent;
    transition: all 0.2s ease-in-out;
}

.tabs-nav button.active-tab {
    color: var(--dark-gray);
    border-bottom-color: var(--primary-red);
}

.tab-panel {
    min-height: 150px;
}

.about-content h4 {
    font-size: 1.1rem;
    color: var(--dark-gray);
    margin-bottom: 10px;
    border-bottom: 1px solid var(--medium-gray);
    padding-bottom: 5px;
}

.about-content p {
    color: #444;
    line-height: 1.5;
}

.favorite-action {
    margin-top: 20px;
    text-align: right;
}

.favorite-action .btn {
    padding: 8px 15px;
    border-radius: 5px;
    font-weight: bold;
}
/* --- Nuevos Estilos para Estadísticas y Habilidades --- */

.stats-content {
    padding: 10px 0;
}

.stats-content h4 {
    font-size: 1.1rem;
    color: var(--dark-gray);
    margin-bottom: 15px;
    border-bottom: 1px solid var(--medium-gray);
    padding-bottom: 5px;
}

.stat-bar-item {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    font-size: 0.95rem;
}

.stat-name {
    flex-basis: 30%;
    text-align: right;
    font-weight: 600;
    margin-right: 10px;
    text-transform: capitalize;
    color: var(--dark-gray);
}

.stat-value {
    flex-basis: 10%;
    font-weight: bold;
    color: var(--primary-red);
}

.stat-bar {
    flex-grow: 1;
    height: 10px;
    background-color: var(--light-gray);
    border-radius: 5px;
    margin-left: 10px;
    overflow: hidden;
}

.stat-fill {
    height: 100%;
    border-radius: 5px;
    transition: width 0.5s ease;
}

.max-stat-note {
    font-size: 0.8rem;
    color: #999;
    text-align: right;
    margin-top: 10px;
}

.abilities-content h4 {
    font-size: 1.1rem;
    color: var(--dark-gray);
    margin-bottom: 15px;
    border-bottom: 1px solid var(--medium-gray);
    padding-bottom: 5px;
}

.ability-tag {
    display: inline-block;
    padding: 5px 10px;
    border-radius: 50px;
    font-size: 0.9rem;
    font-weight: bold;
    text-transform: capitalize;
    margin-right: 10px;
    margin-bottom: 10px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
    opacity: 0.9;
}

.hidden-ability {
    background-color: var(--light-gray) !important;
    color: #444 !important;
    border: 1px dashed #666;
}

.hidden-label {
    font-weight: normal;
    font-size: 0.8em;
    opacity: 0.7;
}
</style>