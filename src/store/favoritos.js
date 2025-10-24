import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useFavoritosStore = defineStore('favoritos', () => {
    const favoritos = ref([])

  
    if(localStorage.getItem("favoritos")){
        favoritos.value = JSON.parse(localStorage.getItem("favoritos"));
    }
    
    const add = (poke) =>{
        favoritos.value.push(poke)
        localStorage.setItem("favoritos", JSON.stringify(favoritos.value));
    };
    
    const remove = (id) => {
       favoritos.value = favoritos.value.filter((poke) => poke.id !== id);
       localStorage.setItem("favoritos", JSON.stringify(favoritos.value)); // Actualizar localStorage después de eliminar
    };
    
    const findpoke = (name) => favoritos.value.find(item => item.name === name);

    return {
        favoritos,
        add,
        remove,
        findpoke
    };
});