<script setup>
import Header from '@/components/layout/Header.vue';
import HeroSection from '@/components/layout/HeroSection.vue';
import ProductSection from '@/components/layout/ProductSection.vue';
import Footer from '@/components/layout/Footer.vue';



</script>

<template>
<div class="body" >
    <main class="main">
        <Header/>
        <HeroSection/>
        <ProductSection/>
    </main>
   
    <Footer/>
</div>   
</template>

<style scoped>

.body{
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
}

.main{
  flex: 1;  
}
    
</style>