<script setup>
import { ref } from 'vue';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '@/firebase';

const category = ref('')
const name = ref('')
const price = ref('')
const description = ref('')
const imageUrl = ref('')

async function uploadProduct() {

if(
    !category.value.trim() ||
    !name.value.trim() ||
    !price.value.trim() ||
    !description.value.trim() ||
    !imageUrl.value.trim()
) {
    alert('Заполните все поле')
    return
}

   try{
    await addDoc(collection(db, 'products'), {
        category: category.value,
        name: name.value,
        price: Number(price.value), 
        description: description.value,
        imageUrl: imageUrl.value
    })
        category.value = ''
        name.value = ''
        price.value = ''
        description.value = ''
        imageUrl.value = ''


    

    alert('Товар создан')
   } catch(error) {
    console.log(error.message)
   }
}

async function createCategory() {
    if(category.value.trim() == ''){
        alert('Заполните поле')
        return
    }
    
    try {
      await addDoc(collection(db, 'categories'), {
        title: category.value,
      }) 
    category.value = ''
    alert('Товар создан')

    } catch(error){
        console.error(error.message)
    }
}


</script>

<template>
    <h2>Создать товар</h2>

    <form @submit.prevent="createCategory" >
        <input type="text" v-model='category' placeholder="Название категории">
        <button>Создать категорию</button>
    </form>

    <form @submit.prevent='uploadProduct'>
        <input v-model="category"  type="text" placeholder="Категория">   
        <input v-model="name"  type="text" placeholder="Название">
        <input v-model="price" type="text" placeholder="Цена">
        <textarea v-model="description" placeholder='Описание'></textarea>
        <input v-model="imageUrl" type="text" placeholder='Ссылка на картинку'>

        <button>Создать товар</button>
    </form>
</template>

<style scoped></style>