<script setup>
import { ref, onMounted } from 'vue'
import { auth, db } from '@/firebase';
import { doc, updateDoc, getDoc, arrayUnion, arrayRemove } from 'firebase/firestore'
import { onAuthStateChanged } from 'firebase/auth';
import { useRouter } from 'vue-router';
import ProductPage from '@/views/ProductPage.vue';

const props = defineProps({
    product: {
        type: Object,
        required: true,
    }
})

const router = useRouter();

const isFavorite = ref(false);
const quantity = ref(0);
const productId = props.product.id || props.product.productId;

async function loadUserData() {
    try {
        const user = auth.currentUser
        if (!user) {
            return
        }

        const userRef = doc(db, 'users', user.uid);
        const userSnapshot = await getDoc(userRef);
        if (!userSnapshot.exists()) return;

        const data = userSnapshot.data()

        // --------------Избранное-----------------

        const favorites = data.favorites || [];

        isFavorite.value = favorites.some((item) => {
            return item.productId === productId
        })

        // -------------Корзина--------------
        const cart = data.cart || [];
        const cartItem = cart.find((item) => {
            return item.productId === productId
        })

        if (cartItem) {
            quantity.value = cartItem.quantity
        }

        console.log('favorites', favorites)
        console.log('cart', cart)
    } catch (error) {
        console.log(error)
    }
}



async function toggleFavorite() {
    try {
        const user = auth.currentUser

        if (!user) {
            alert('Войдите в аккаунт')
            return
        }

        const userRef = doc(db, 'users', user.uid)

        if (isFavorite.value) {
            await updateDoc(userRef, {
                favorites: arrayRemove({
                    productId: productId,
                    name: props.product.name,
                    price: props.product.price,
                    imageUrl: props.product.imageUrl,
                })
            })
            isFavorite.value = false
            console.log('Товар удален из избранного')
        } else {
            await updateDoc(userRef, {
                favorites: arrayUnion({
                    productId: productId,
                    name: props.product.name,
                    price: props.product.price,
                    imageUrl: props.product.imageUrl,
                })
            })
            isFavorite.value = true
            console.log('Товар добавлен в избранное')
        }

    } catch (error) {
        console.log(error)
    }
}

async function addToCart() {
    try {
        const user = auth.currentUser
        if (!user) {
            return
        }
        quantity.value = 1
    await saveCart()   
    } catch (error) {
        console.log(error)
    }
}

async function increaseQuantity() {
        quantity.value++
        await saveCart()
}

async function decreaseQuantity() {
    if(quantity.value > 0) {
        quantity.value--
        await saveCart()
    }
}



async function saveCart() {
    try {
        const user = auth.currentUser
        if (!user) {
            alert('Войдите в аккаунт')
            return
        }
        const userRef = doc(db, 'users', user.uid);
        const snapshot = await getDoc(userRef);
        const data = snapshot.data()
        let cart = data.cart || [];

        const index = cart.findIndex((item) => {
            return item.productId === productId
        })

        if (quantity.value === 0) {
            if (index !== -1) {
                cart.splice(index, 1)
            }
        } else if(index !== -1) {
            cart[index].quantity = quantity.value
        } else {
            cart.push({
                productId,
                name: props.product.name,
                price: props.product.price,
                imageUrl: props.product.imageUrl,
                quantity: quantity.value
            })
        }
        await updateDoc(userRef, {
            cart
        })

    } catch (error) {
        console.log(error)
    }
}

function openProduct() {
    router.push({
        name: 'ProductPage',
        params: {
            id: productId,
        }
    })
}




onMounted(() => {
    loadUserData()
})
</script>

<template>
    <div class="card__wrapper">
        <button @click="toggleFavorite()" class="card__like-button" :class="{ active: isFavorite }"></button>
        <button  v-if="quantity == 0"   @click="addToCart()">корзина</button>
        <div v-else>
            <button @click="decreaseQuantity()">-</button>
            <span>{{ quantity}}</span>
            <button @click="increaseQuantity()">+</button>
        </div>
        <img @click="openProduct()"  class="card__image" :src="product.imageUrl" :alt="product.name">
        <div class='card__price-wrapper'>
            <h2 class="card__title">{{ product.title }}</h2>
            <p class="card__price">{{ product.price }}</p>
        </div>
    </div>
</template>

<style scoped>
.card__wrapper {
    position: relative;
    width: 350px;
    height: 408px;
    border-radius: 30px;
    box-shadow: 10px 6px 15px 5px rgba(0, 0, 0, 0.3);
}

.card__like-button {
    position: absolute;
    left: 122px;
    top: 15px;
    display: inline-block;
    background: url(../../img/like.png);
    background-repeat: no-repeat;
    background-position: center;
    width: 20px;
    height: 20px;
    border: none;
    cursor: pointer;
}

.card__image {
    margin: 0 auto;
    width: 220px;
    height: 238px;
    margin-bottom: 55px;
    display: block;
}

.card__price-wrapper {
    width: 315px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: Montserrat;

}

.card__title {
    font-family: Montserrat;
    font-weight: 600;
    font-size: 17px;
    line-height: 100%;
    color: #1C1C27;
    max-width: 140px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.card__price {
    font-family: Montserrat;
    font-weight: 600;
    font-size: 17px;
    line-height: 100%;
    color: #FFA542;
}

.active {
    background: url(../../img/like-active.png);
    background-repeat: no-repeat;
}
</style>