<script setup>
import { useAuthStore } from '@/store/auth';
import { useFavoritosStore } from '@/store/favoritos'; // Importar el store de favoritos para el contador
import { storeToRefs } from 'pinia';
import { useRouter, RouterLink } from 'vue-router'; // Asegurar RouterLink esté importado

const authStore = useAuthStore();
const router = useRouter();
const favoritosStore = useFavoritosStore(); // Instancia del store de favoritos

// Obtenemos el estado y el usuario
const { isAuthenticated, user } = storeToRefs(authStore);
const { logout } = authStore;

// Obtenemos el contador de favoritos
const { favoritos } = storeToRefs(favoritosStore);

// Redirigir al login si no está autenticado
if (!isAuthenticated.value) {
    // Nota: Es mejor usar un watcher para la redirección, pero la lógica simple funciona por ahora.
    router.push('/login');
}

const handleLogout = () => {
    logout();
};
</script>

<template>
    <div class="profile-container">
        <div v-if="user" class="profile-card">
            <RouterLink to="/pokemons" class="back-link">
                &lt; Volver a la Pokédex
            </RouterLink>
            
            <div class="profile-header">
                <div class="avatar-circle">
                    <span class="avatar-letter">{{ user.name.charAt(0).toUpperCase() }}</span>
                </div>
            </div>

            <div class="profile-body">
                <h1 class="username">{{ user.name.toLowerCase().replace(/\s/g, '') }}</h1>
                <p class="user-email">📧 {{ user.email }}</p>

                <div class="stats-grid">
                    <div class="stat-box favorite-stat">
                        <p class="stat-count">{{ favoritos.length }}</p> 
                        <p class="stat-label">Favoritos</p> </div>
                    <div class="stat-box caught-stat"> <p class="stat-count">15</p> 
                        <p class="stat-label">Capturados</p>
                    </div>
                    <div class="stat-box medals-stat"> <p class="stat-count">8</p> 
                        <p class="stat-label">Medallas</p>
                    </div>
                </div>
                
                <button @click="handleLogout" class="logout-button">Cerrar Sesión</button>

                <div class="info-sections">
                    <div class="info-card">
                        <h3 class="info-title">Sobre la Pokédex</h3>
                        <p class="info-text">Explora la primera generación de Pokémon. Descubre sus tipos, estadísticas y guarda tus favoritos para tener acceso rápido.</p>
                    </div>
                    <div class="info-card">
                        <h3 class="info-title">Características</h3>
                        <ul class="info-list">
                            <li>151 Pokémon de la primera generación</li>
                            <li>Sistema de favoritos personalizado</li>
                            <li>Información detallada de cada Pokémon</li>
                        </ul>
                    </div>
                </div>
            </div>

        </div>
        
        <div v-else class="not-logged-in">
            <p>Necesitas iniciar sesión para ver tu perfil.</p>
            <RouterLink to="/login" class="login-button">Ir a Iniciar Sesión</RouterLink>
        </div>
    </div>
</template>

<style scoped>
.profile-container {
    display: flex;
    justify-content: center;
    padding: 20px 0;
}

.profile-card {
    background: var(--card-bg);
    width: 100%;
    max-width: 700px;
    border-radius: var(--border-radius-base);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    position: relative;
    padding-bottom: 20px;
}

.back-link {
    position: absolute;
    top: 20px;
    left: 30px;
    color: var(--dark-gray);
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s;
    z-index: 10;
}

.back-link:hover {
    color: var(--primary-red);
}

/* Header Rojo */
.profile-header {
    background-color: var(--primary-red);
    height: 150px;
    position: relative;
    display: flex;
    justify-content: center;
    margin-bottom: 50px; /* Espacio para que el avatar se superponga */
}

.avatar-circle {
    position: absolute;
    bottom: -50px; /* Sobresale del header */
    width: 100px;
    height: 100px;
    background-color: var(--primary-red);
    border-radius: 50%;
    border: 5px solid var(--white);
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

.avatar-letter {
    font-size: 3rem;
    font-weight: bold;
    color: var(--white);
}

.profile-body {
    padding: 0 30px;
    text-align: center;
}

.username {
    font-size: 1.8rem;
    font-weight: 600;
    margin-top: 20px;
    margin-bottom: 5px;
    text-transform: lowercase; /* Como en el diseño */
}

.user-email {
    color: #666;
    margin-bottom: 30px;
    font-size: 1rem;
}

/* Grid de Estadísticas */
/* Grid de Estadísticas */
.stats-grid {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-bottom: 30px;
}

.stat-box {
    padding: 15px 25px;
    border-radius: 8px;
    text-align: center;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
    flex-basis: 30%; /* Para distribuir las 3 cajas */
}

.favorite-stat {
    background-color: #ffeaea; /* Fondo rosa pálido */
}

.caught-stat { /* NUEVO: para Capturados (Amarillo) */
    background-color: #fff9e6; 
}

.medals-stat { /* NUEVO: para Medallas (Azul pálido) */
    background-color: #e6f7ff; 
}

.stat-count {
    font-size: 1.5rem;
    font-weight: bold;
    margin: 0;
    line-height: 1;
}

.favorite-stat .stat-count {
    color: var(--primary-red);
}

.caught-stat .stat-count { /* Color para Capturados */
    color: #ffc107; 
}

.medals-stat .stat-count { /* Color para Medallas */
    color: #3f51b5; 
}

.stat-label {
    font-size: 0.9rem;
    color: #666;
    margin: 0;
    margin-top: 5px;
}

.logout-button {
    background-color: #6c757d;
    color: var(--white);
    border: none;
    padding: 10px 20px;
    border-radius: 6px;
    font-size: 1rem;
    cursor: pointer;
    transition: background-color 0.3s;
    margin-bottom: 30px;
}

.logout-button:hover {
    background-color: #5a6268;
}

/* Secciones de Información */
.info-sections {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-top: 20px;
    text-align: left;
}

.info-card {
    background-color: var(--light-gray);
    padding: 20px;
    border-radius: 8px;
    min-height: 150px;
}

.info-title {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--dark-gray);
    margin-bottom: 10px;
    border-bottom: 2px solid var(--medium-gray);
    padding-bottom: 5px;
}

.info-text {
    font-size: 0.95rem;
    color: #444;
    line-height: 1.5;
}

.info-list {
    list-style: disc;
    padding-left: 20px;
    margin: 0;
    font-size: 0.95rem;
    color: #444;
}

/* Media query para móviles */
@media (max-width: 600px) {
    .info-sections {
        grid-template-columns: 1fr;
    }
}

.not-logged-in {
    text-align: center;
    padding: 30px;
}

.not-logged-in p {
    margin-bottom: 20px;
    font-size: 1.1rem;
    color: #666;
}

.login-button {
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
</style>