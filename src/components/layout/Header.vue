<script setup>
import {signOut, onAuthStateChanged} from 'firebase/auth'
import { auth, db } from '@/firebase.js';
import PhoneDropdown from '../ui/PhoneDropdown.vue';
import {useRouter} from 'vue-router'
import { ref, onMounted, onUnmounted} from 'vue';
import { onSnapshot, doc, getDoc } from 'firebase/firestore';

const router = useRouter()
const favoritesCount = ref(0)
const cartCount = ref(0)
const isLoading = ref(true)





async function loadCounters(user) {
   try{
      const userRef = doc(db, 'users', user.uid);
      onSnapshot(userRef, (userSnapshot) => {
            if(userSnapshot.exists()) {
      const data = userSnapshot.data();
      console.log(data)
      const favorites = data.favorites || [];
      const cart = data.cart || [];

      favoritesCount.value = favorites.length;
      cartCount.value = cart.reduce((total, item) => {
         return total +  Number(item.quantity || 0)
      }, 0)
   }
      })


   
   } catch(error){
      console.log(error)
      
   } finally {
      isLoading.value = false
   }
   

   
}

async function logOut(){
   try{
      await signOut(auth)
      router.push('/RegisterPage')

   }catch(error){
      console.log(error)
   }
   
}

onMounted(()=>{
   onAuthStateChanged(auth, (user) => {
      if(user) {
         loadCounters(user)
      } else {
        favoritesCount.value = 0;
        cartCount.value = 0
      }
   })
})
</script>

<template>
   <header class="header">
      <div class="left__wrapper">
         <h2 class="hesder__logo">QPICK</h2>
         <PhoneDropdown/>
      </div>

       
   <div class="batton__wrapper">
      <div class="counter__wrapper">
        <button class="favorites__button" @click="router.push('/FavoritesPage')"></button>
        <span v-if="!isLoading"   class="favorites__counter">{{  favoritesCount }}</span> 
      </div>
      <div class="counter__wrapper">
         <button  class="cart__button" @click="router.push('/CartPage')"></button> 
         <span v-if="!isLoading" class="favorites__counter">{{ cartCount }}</span>  
      </div>
      
      <button @click="logOut">Выйти</button>
   </div>

   </header>
  
   
    
</template>

<style scoped>



.header{
   display: flex;
   justify-content: space-between;
   align-items: center;
   width: 1095px;
   margin: 0 auto;
}

.hesder__logo{
   margin-right: 75px;
}

.left__wrapper{
   display: flex;
   align-items: center;
   
}

.counter__wrapper{
   position: relative;
   display: inline-block;
   line-height: 0;
}

.batton__wrapper{
   display: flex;
   gap: 40px;  
}

.favorites__counter{
   position: absolute;
   display: flex;
   align-items: center;
   justify-content: center;
   top: -10px;
   right: -10px;
   width: 18px;
   height: 18px;
   background: orange;
   border-radius: 50%;
   margin: 0;
   letter-spacing: 0;
   line-height: normal;
   color: black;
}

.favorites__button{
   background: url(../../img/like.png);
   width: 23px;
   height: 23px;
   border: none;
   background-position: center;
   background-repeat: no-repeat;
}

.cart__button{
   background: url(../../img/Vector.png);
      width: 23px;
   height: 23px;
   border: none;
   background-position: center;
    background-repeat: no-repeat;
}
</style>