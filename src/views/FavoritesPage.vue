<script setup>
import { ref, onMounted } from 'vue'
import { auth, db } from '@/firebase';
import { doc, getDoc } from 'firebase/firestore'
import { onAuthStateChanged } from 'firebase/auth';
import ProductCard from '@/components/ui/ProductCard.vue';

const favorites = ref([])

onAuthStateChanged(auth, async (user) => {
    if (!user) {
        console.log('Пользователь не авторизован')
        return
    }

    console.log('user.uid:', user.uid)


    try {
        const userRef = doc(db, 'users', user.uid);
        const userSnapshot = await getDoc(userRef);

        if (userSnapshot.exists()) {
            favorites.value = userSnapshot.data().favorites || []
            console.log(favorites.value)
            console.log(favorites.value.length)
        }

    } catch (error) {
        console.log(error)
    }
})

</script>

<template>
    <section>
        <h2>Избранное</h2>
        <p>В избранном: {{favorites.length}}</p>

        <p v-if="favorites.length === 0">У вас пока нет избранных товаров</p>
        <div class="cards" v-else>
            <ProductCard v-for="product in favorites" :product='product':key='product.productId'/>
        </div>

    </section>


</template>

<style scoped>
.cards{
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 350px));
    gap: 30px;
    justify-content: center;
}
</style>