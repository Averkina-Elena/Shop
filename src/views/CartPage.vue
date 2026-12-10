<script setup>
import { ref, onMounted, computed } from 'vue';
import { auth, db } from '@/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import Footer from "@/components/layout/Footer.vue";
import Header from '@/components/layout/Header.vue';
import { onAuthStateChanged } from 'firebase/auth';
import { useRouter } from 'vue-router';

const router = useRouter();

const cart = ref();
const error = ref('');
const isLoading = ref(true)

const totalPrice = computed(() => {
    return cart.value.reduce((total, item) => {
        return total + item.price * item.quantity 
    }, 0)
})

async function loadCart(user) {
    try {
        const userRef = doc(db, 'users', user.uid);
        const userSnapshot = await getDoc(userRef);

        if (!userSnapshot.exists()) {
            error.value = 'Данные пользователя не найдены';
            return
        }

        const data = userSnapshot.data();
        cart.value = data.cart || [];

        console.log('Корзина:', cart.value)

    } catch (err) {

        console.log(err);
        error.value = 'Не удалось загрузить корзину';
    } finally {
        isLoading.value = false
    }

}

async function increaseQuantity(item) {
    try {
        item.quantity++;

        const user = auth.currentUser;

        const userRef = doc(db, 'users', user.uid);
        await updateDoc(userRef, {
            cart: cart.value
        })
        console.log('Количество увеличено:', item.quantity)
    } catch (error) {
        console.log(error)
    }
}

async function decreaseQuantity(item) {
    try {
        if (item.quantity > 1) {
            item.quantity--;
        } else {

        }


        const user = auth.currentUser;

        const userRef = doc(db, 'users', user.uid);
        await updateDoc(userRef, {
            cart: cart.value
        })
        console.log('Количество уменьшено:', item.quantity)
    } catch (error) {
        console.log(error);
    }
}

 async function removeFromCart(item){
    try{
        const user = auth.currentUser;
        cart.value = cart.value.filter((cartItem) => {
            return cartItem.productId !== item.productId
        })

        const userRef = doc(db, 'users', user.uid);
        await updateDoc(userRef, {
            cart: cart.value
        })

        console.log('Товар удален из корзины');
    }
    catch(error){
        console.log(error)
    }
 }

 
onMounted(() => {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            console.log('Пользователь авторизован', user.email);
            loadCart(user)
        } else {
            error.value = 'Войдите в аккаунт';
            console.log('Пользователь не авторизован')
        }
    })
})

</script>

<template>
    <div class="page">
        <Header/>
        <main class="main">
            <p v-if="isLoading">Загрузка корзины...</p>
            <p v-else-if="error">{{ error }}</p>
            <div class='banner__wrapper' v-else-if="cart.length == 0">
                <img class='banner__img' src="../img/Illustration.svg" alt="">
                <h2 class='banner__title'>Корзина пуста</h2>
                <p class='banner__text'>Но это никогда не поздно исправить :)</p>
                <button @click="router.push('/mainPage')"   class='banner__button'>В каталог товаров</button>
            </div>

            <div v-else class='wrapper'>
                <div class='cart__list'>
                    <div v-for="item in cart">
                        <div class="cart__item">
                            <div class='cart__wrapper'>
                                <div class='cart__image-wrapper'>
                                    <img :src="item.imageUrl" :alt="item.name" class='catr__image'>
                                </div>

                                <div class='cart__quantity'>
                                    <button @click="decreaseQuantity(item)" class='quantity__button'>-</button>
                                    <span class='quantity'>{{ item.quantity }}</span>
                                    <button @click="increaseQuantity(item)" class='quantity__button'>+</button>
                                </div>
                            </div>



                            <div class='cart__info'>
                                <h2 class='cart__name'>{{ item.name }}</h2>
                                <p class='cart__price'>{{ item.price }}</p>
                            </div>

                            <button  @click="removeFromCart(item)"  class='cart__delete-button'></button>
                            <p class='cart__price-total'>{{ item.price * item.quantity }}</p>
                        </div>
                    </div>
                </div>



                <div class="total">
                    <div class="total__price-wrapper">
                        <h2 class="total__title">Итого</h2>
                        <p class="total__price">{{ totalPrice }}</p>
                    </div>
                    <button class="total__button">Оформить заказ</button>
                </div>
            </div>



        </main>

        <Footer />

    </div>
</template>

<style scoped>

    .banner__wrapper{
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .banner__img{
        max-width: 409px;
        margin: 0 0 30px 0;
    }

    .banner__title{
        margin: 0 0 10px 0;
        font-family: Montserrat;
        font-weight: 500;
        font-style: Medium;
        font-size: 30px;
        line-height: 100%;
        color: #101010;
    }

    .banner__text{
        margin: 0 0 10px 0;
        font-family: Montserrat;
        font-weight: 400;
        font-style: Regular;
        font-size: 20px;
        line-height: 100%;
        color: #838383;
    }

    .banner__button{
        border-radius: 20px;
        color:#FFFFFF;
        width: 540px;
        height: 65px;
        background-color:#101010;
        font-family: Montserrat;
        font-weight: 600;
        font-style: SemiBold;
        font-size: 20px;
        line-height: 100%;
        letter-spacing: 0%;
        
    }
    .page{
        max-width: 1258px;
        margin: 0 auto;
    }

    .total {
        width: 349px;
        background-color: #FFFFFF;
        border-radius: 20px;
        align-self: flex-start;
    }

    .total__price-wrapper{
        padding: 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        background-color: #FFFFFF;
        color: #000000;
        border-radius: 20px 20px 0 0 ;
    }

    .total__title {
        line-height: 0;
        font-family: Montserrat;
        font-weight: 600;
        font-style: SemiBold;
        font-size: 15px;
    }

    .total__price {
        line-height: 0;
        font-family: Montserrat;
        font-weight: 600;
        font-style: SemiBold;
        font-size: 15px;
    }

    .total__button{
        padding: 22px 14px;
        font-family: Montserrat;
        font-weight: 600;
        font-style: SemiBold;
        font-size: 17px;
        text-align: center;
        width: 100%;
        color:#FFFFFF;
        background-color: #101010;
        border-radius: 20px;
    }

    .main {
        margin-top: 61px;
        flex: 1;
    }

    .wrapper {
        display: flex;
        justify-content: space-between;
    }

    .cart__list{
        display: flex;
        flex-direction: column;
        gap: 15px;
    }

    .page {
        display: flex;
        flex-direction: column;
        min-height: 100dvh;
    }

    .cart__item {
        position: relative;
        display: flex;
        border-radius: 30px;
        background: #FFFFFF;
        width: 100%;
        max-width: 633px;
        /* justify-content: space-between; */
        padding: 18px;
    }

    .cart__wrapper {
        flex-shrink: 0;
        margin-right: 23px;
    }

    .cart__image-wrapper {
        overflow: hidden;
        width: 136px;
        height: 146px;
        display: flex;
        align-items: center;
        justify-content: center;

    }

    .catr__image {
        object-fit: contain;
        width: 100%;
        height: 100%;
        display: block;
    }

    .cart__quantity {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 30px;
    }

    .quantity__button {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 40px;
        width: 40px;
        border-radius: 30px;
        background: #FFCE7F;
        color: #FFFFFF;
        line-height: 0;
        border: none;
        font-size: 25px;
        padding: 0;
        margin: 0;
    }

    .quantity {
        font-family: Montserrat;
        font-weight: 600;
        font-style: SemiBold;
        font-size: 17px;
        line-height: 100%;
    }

    .cart__info {
        display: flex;
        justify-content: center;
        flex-direction: column;
        min-width: 396px;
        width: 70%;

    }

    .cart__name {
        font-family: Montserrat;
        font-weight: 500;
        font-style: Medium;
        font-size: 17px;
        line-height: 100%;
    }

    .cart__price {
        font-family: Montserrat;
        font-weight: 600;
        font-style: SemiBold;
        font-size: 15px;
        line-height: 100%;
    }

    .cart__delete-button {
        position: absolute;
        background: url(../img/delete.svg);
        border: none;
        background-repeat: no-repeat;
        background-position: center;
        width: 20px;
        height: 20px;
        top: 18px;
        right: 28px;
    }

    .cart__price-total {
        position: absolute;
        bottom: 21px;
        right: 28px;
        font-family: Montserrat;
        font-weight: 600;
        font-style: SemiBold;
        font-size: 15px;
        line-height: 100%;
    }
    </style>