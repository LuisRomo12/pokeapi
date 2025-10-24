import axios from 'axios';
import { ref } from 'vue';

export const useGetData = () => {
    const data = ref(null);
    const error = ref(null);
    const loading = ref(true);
    
    const getData = async (url) => {
        loading.value = true;
        error.value = null; // Reiniciar error antes de la nueva petición
        try {
            const res = await axios.get(url);
            data.value = res.data; 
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
    };
}