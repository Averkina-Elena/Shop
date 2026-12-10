<script setup>
import { ref } from 'vue';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import {doc, setDoc} from 'firebase/firestore';
import {db, auth} from '@/firebase'
import { useRouter } from 'vue-router';

const email = ref('');
const password= ref('');
const router = useRouter();

async function register() {
    try {
    const userCredential = await createUserWithEmailAndPassword(auth, email.value, password.value);
    const user = userCredential.user
    await setDoc(
        doc(db, 'users', user.uid),
        {
            email: user.email,
            favorites: [],
            cart: []
        }
    )
       alert('Пользователь зарегистрирован')
       router.push('/adminDashboard')
    } catch(error) {
        console.log(error.message)
    }
}
</script>

<template>
<h2>Регистрация</h2>
<form @submit.prevent='register'>
    <input v-model="email" type="email" placeholder="Email">
    <input v-model="password" type="password" placeholder="password">
    <button>Регистрация</button>
</form>
    
  
</template>

<style scoped></style>