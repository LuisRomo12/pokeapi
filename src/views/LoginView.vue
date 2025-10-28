<script setup>
import { ref } from 'vue';
import { useAuthStore } from '@/store/auth'; // Importamos el nuevo store
import { useRouter, RouterLink } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

// Si ya está autenticado, redirigir al perfil
if (authStore.isAuthenticated) {
    router.push('/perfil');
}

const email = ref('');
const password = ref('');
const loginError = ref(false);

const handleLogin = () => {
    loginError.value = false;
    
    if (authStore.login(email.value, password.value)) {
        // La redirección está en el store (a /perfil)
    } else {
        loginError.value = true;
    }
};
</script>


<template>
    <div class="login-page-container">
        <div class="login-header-info">
            <img src="/favicon.ico" alt="Pokeball Logo" class="login-logo">
            <h1 class="login-title">Pokédex Digital</h1>
            <p class="login-subtitle">Explora el mundo Pokémon</p>
        </div>

        <form @submit.prevent="handleLogin" class="login-form">
            <h2 class="form-title">Iniciar Sesión</h2>
            
            <div class="form-group">
                <label for="email" class="sr-only">Email</label>
                <div class="input-icon-wrapper">
                    <span class="icon">📧</span> 
                    <input 
                        type="email" 
                        id="email" 
                        v-model="email" 
                        placeholder="tu@email.com" 
                        required 
                        class="form-input with-icon"
                    >
                </div>
            </div>
            
            <div class="form-group">
                <label for="password" class="sr-only">Contraseña</label>
                <div class="input-icon-wrapper">
                    <span class="icon">🔒</span>
                    <input 
                        type="password" 
                        id="password" 
                        v-model="password" 
                        placeholder="••••••••" 
                        required 
                        class="form-input with-icon"
                    >
                </div>
            </div>
            
            <p v-if="loginError" class="error-message">
                Credenciales incorrectas. Prueba con user@poke.com y 12345.
            </p>

            <button type="submit" class="login-button">Iniciar Sesión</button>

            <div class="register-link">
                ¿No tienes cuenta? <RouterLink to="/register">Regístrate</RouterLink>
            </div>
        </form>

        <p class="login-footer-text">Descubre, captura y colecciona tus Pokémon favoritos</p>
    </div>
</template>

<style scoped>
/* Oculta el contenido principal de App.vue para que el Login ocupe toda la pantalla */
.login-page-container {
    position: fixed; 
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: var(--primary-red); /* Fondo rojo como en el diseño */
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: var(--white);
    z-index: 9999; /* Asegurar que se superponga al resto de la app */
    padding: 20px;
    box-sizing: border-box;
}

.login-header-info {
    text-align: center;
    margin-bottom: 30px;
}

.login-logo {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    margin-bottom: 10px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

.login-title {
    font-size: 2.2rem;
    font-weight: bold;
    margin: 0;
    color: var(--white);
}

.login-subtitle {
    font-size: 1.1rem;
    margin: 5px 0 0;
    opacity: 0.9;
}

.login-form {
    background: var(--card-bg);
    padding: 30px 40px;
    border-radius: 20px; /* Bordes más suaves */
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    width: 100%;
    max-width: 380px;
    text-align: center;
}

.form-title {
    color: var(--primary-red);
    margin-bottom: 30px;
    font-size: 1.5rem;
}

.form-group {
    margin-bottom: 20px;
    text-align: left;
}

.input-icon-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    border: 1px solid var(--medium-gray);
    border-radius: 8px;
    padding-left: 10px;
    background-color: var(--white);
}

.input-icon-wrapper .icon {
    font-size: 1.2rem;
    margin-right: 10px;
    color: var(--dark-gray);
}

.form-input {
    width: 100%;
    padding: 12px 15px;
    border: none;
    border-radius: 8px;
    font-size: 1rem;
    box-sizing: border-box;
    transition: box-shadow 0.3s;
}

.form-input.with-icon {
    padding-left: 5px; /* Ajuste para el icono */
}

.form-input:focus {
    outline: none;
}

/* Ocultar labels visualmente pero mantenerlas accesibles */
.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    border: 0;
}

.login-button {
    background-color: var(--primary-red);
    color: var(--white);
    border: none;
    padding: 12px;
    border-radius: 8px;
    font-size: 1.1rem;
    font-weight: bold;
    cursor: pointer;
    transition: background-color 0.3s;
    width: 100%;
    margin-top: 15px;
    box-shadow: 0 4px 10px rgba(217, 0, 0, 0.4);
}

.login-button:hover {
    background-color: var(--dark-red);
}

.register-link {
    margin-top: 20px;
    font-size: 0.95rem;
    color: var(--dark-gray);
}

.register-link a {
    color: var(--primary-red);
    font-weight: bold;
    text-decoration: none;
}

.login-footer-text {
    margin-top: 30px;
    font-size: 0.9rem;
    opacity: 0.8;
}
</style>