<script setup>
import {ref, onMounted} from 'vue';
import {collection, getDocs} from 'firebase/firestore';
import ProductCard from '../ui/ProductCard.vue';
import { db } from '@/firebase';

const categories = ref([]);

async function loadProducts(){
    try{
        const snapshot = await getDocs(collection(db, 'products'));
        const products = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }))

        console.log('products', products)

        const groupedProducts = {};

        products.forEach(product => {
            if(!groupedProducts[product.category]) {
                groupedProducts[product.category] = []
            }

            groupedProducts[product.category].push(product)
        });

        console.log("groupedProducts", groupedProducts)

    categories.value = Object.keys(groupedProducts).map(
        categoryName => ({
            title: categoryName,
            products: groupedProducts[categoryName]
        })
    )

    console.log("categories", categories)
        
    } catch (error) {
        console.log(error)
    }
 }

 onMounted(() => {
    loadProducts()
 })
</script>

<template>
    <section class="section" v-for="category in categories" :key='category.title'>
        <h2 class="title">{{ category.title }}</h2>
        <div class="cards">
            <ProductCard v-for='product in category.products' :key='product.id' :product='product'/>
        </div>
    </section>
</template>

<style scoped>
.section {
    margin: 0 auto;
    max-width: 1200px;


}

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 350px));
    gap: 30px;
    justify-content: center;
}
</style>