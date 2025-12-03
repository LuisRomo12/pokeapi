import axios from 'axios';
import { ref } from 'vue';

// ... (importaciones existentes)

export const useGetData = () => {
    const data = ref(null);
    const error = ref(null);
    const loading = ref(true);
    // NUEVAS PROPIEDADES PARA PAGINACIÓN
    const next = ref(null);
    const previous = ref(null);
    
    const getData = async (url) => {
        loading.value = true;
        error.value = null; // Reiniciar error antes de la nueva petición
        try {
            const res = await axios.get(url);
            data.value = res.data; 
            // ASIGNAR ENLACES DE PAGINACIÓN
            next.value = res.data.next;
            previous.value = res.data.previous;
        }catch (e) {
            // console.error(e);
            error.value = 'error de tu servidor';
        }finally {
            loading.value = false;
        }
    };

    return {
        getData,
        data,
        loading,
        error,
        next, 
        previous,
    };
}