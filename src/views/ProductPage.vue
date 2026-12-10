<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/firebase";
import Footer from "@/components/layout/Footer.vue";




const route = useRoute();

const product = ref(null);
const isLoading = ref(true);
const error = ref("");

async function loadProduct() {
    try {
        const productId = route.params.id;
        console.log("ID товара:", productId)
        const productRef = doc(db, "products", productId)
        const productSnapshot = await getDoc(productRef)

        console.log(productSnapshot)

        if (!productSnapshot.exists()) {
            error.value = "Товар не найден"
            return
        }
        product.value = {
            id: productSnapshot.id,
            ...productSnapshot.data()
        }
        console.log(product.value)

    } catch (err) {
        console.log(err)
        error.value = "Товар не найден. Произошла ошибка"
    } finally {
        isLoading.value = false
    }

}

onMounted(() => {
    loadProduct()
})

</script>

<template>
    <div class='page'>
    <div class='page-content'>

    
    
    <div v-if="isLoading" class="loading">
        <p class="loading__title">Загрузка товара</p>
    </div>

    <div v-else-if="!product" class="not-found">
        <h2 class="not-found__title">Товар не найден</h2>
        <button class="back-button">Вернуться назад</button>
    </div>

    <main class="main" v-else>
        <section class="product-page">
            <div class="product">
                <div class="product__image-wrapper">
                    <img :src="product.imageUrl" :alt="product.name" class="product__image">
                    <img :src="product.imageUrl" :alt="product.name" class="product__image">
                    <img :src="product.imageUrl" :alt="product.name" class="product__image">
                    <img :src="product.imageUrl" :alt="product.name" class="product__image">
                    <img :src="product.imageUrl" :alt="product.name" class="product__image">
                </div>

                <div class="product__price-wrapper">
                    <h2 class="product__title">{{ product.name }}</h2>
                    <p class="product__price">{{ product.price }} руб.</p>
                </div>
            </div>



            <section class="product__down">
                <div class="product__down-left">
                    <h3 class="product__down-title">Описание и характеристики</h3>
                    <div class="product__wrapper">
                        <div class="product__description-wrapper">
                            <p class="product__down-description">{{ product.description }}</p>
                            <p class="product__down-description">{{ product.description }}</p>
                            <p class="product__down-description">{{ product.description }}</p>
                            <p class="product__down-description">{{ product.description }}</p>
                            <p class="product__down-description">{{ product.description }}</p>
                            <p class="product__down-description">{{ product.description }}</p>
                            <p class="product__down-description">{{ product.description }}</p>
                            <p class="product__down-description">{{ product.description }}</p>
                            <p class="product__down-description">{{ product.description }}</p>
                            <p class="product__down-description">{{ product.description }}</p>
                        </div>
                    </div>

                </div>

                <div class="product__down-right">
                    <button class="product__button">Купить</button>
                    <button class="product__button">Добавить в корзину</button>
                </div>
            </section>


        </section>
        
    </main>
</div>
<Footer/>
</div>

</template>

<style scopet>
.page {
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
}

.page-content {
    flex: 1;
}

.main{
    background: #EAEAEA;
}

.product-page {
    max-width: 1200px;
    width: 100%;
    margin: 14px auto;
}

.product {
    margin: 0 0 23px 0;
    display: flex;
    flex-direction: column;
    gap: 15px;
    border-radius: 30px;
    background: white;
    box-shadow: 10px 6px 15px 5px rgba(0, 0, 0, 0.15);
    padding: 30px;
}

.product__image-wrapper {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    max-width: 1100px;
    gap: 10px;
}

.product__image {
    max-height: 300px;
    object-fit: contain;
}

.product__title {
    font-family: Montserrat;
    font-weight: 600;
    font-style: SemiBold;
    font-size: 25px;
    color: #1C1C27;

}

.product__price {
    font-family: Montserrat;
    font-weight: 600;
    font-style: SemiBold;
    font-size: 28px;
    color: #1C1C27;
}

.product__price-wrapper {
    display: flex;
    justify-content: space-between;
}

.product__down {
    display: grid;
    grid-template-columns: 3fr 1fr;
    gap: 31px;
}

.product__down-left {
    display: flex;
    flex-direction: column;
    border-radius: 15px;
    box-shadow: 10px 6px 15px 5px rgba(0, 0, 0, 0.15);
}

.product__down-title {
    font-family: Montserrat;
    font-weight: 600;
    font-style: SemiBold;
    font-size: 20px;
    color: #1C1C27;
    padding: 21px;
    border-radius: 15px;
    background: #FFFFFF;
}

.product__wrapper {
    background-color: #F9F9F9;
}

.product__description-wrapper {
    margin: 24px;
}

.product__down-description {
    margin: 0 0 10px 0;
    font-family: Montserrat;
    font-weight: 500;
    font-style: Medium;
    font-size: 15px;
    color: #1C1C27;
}

.product__down-description:last-child {
    margin: 0;
}

.product__button{
    margin-bottom: 18px;
    width: 100%;
    height: 45px;
    border-radius: 10px;
    background: #101010;
    color: #FFFFFF;
}
</style>