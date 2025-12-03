import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

export const useAuthStore = defineStore('auth', () => {
    
    // Simula si el usuario está logeado
    const isAuthenticated = ref(false);
    
    // Simula la información del usuario
    const user = ref(null); 
    
    const router = useRouter();

    // Simula el inicio de sesión
    const login = (email, password) => {
        // En una aplicación real, aquí harías la llamada a la API.
        // Por ahora, simulamos el éxito con credenciales de prueba
        if (email === 'user@poke.com' && password === '12345') {
            isAuthenticated.value = true;
            user.value = { 
                name: 'Ash Ketchum', 
                email: email, 
                favoritePokemon: 'Pikachu',
                role: 'Trainer' 
            };
            
            // Opcional: Persistir el estado en localStorage (mejor que el de favoritos)
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('user', JSON.stringify(user.value));

            // Redirigir a la vista de perfil después del login
            router.push('/perfil');
            return true;
        } else {
            return false;
        }
    };

    // Simula el cierre de sesión
    const logout = () => {
        isAuthenticated.value = false;
        user.value = null;
        
        // Limpiar localStorage
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('user');
        
        // ********************************************
        // CAMBIO CLAVE: Redirigir a la ruta /login
        // ********************************************
        router.push('/login'); 
    };
    
    // Intenta cargar el estado de autenticación al iniciar la app
    if (localStorage.getItem('isAuthenticated') === 'true' && localStorage.getItem('user')) {
        isAuthenticated.value = true;
        user.value = JSON.parse(localStorage.getItem('user'));
    }

    return {
        isAuthenticated,
        user,
        login,
        logout
    };
});