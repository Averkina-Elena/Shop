<script setup>
import { ref, computed } from 'vue';

const nums = [1,2,3,4,5,6,7,8,9];

const sum = nums.reduce(function(currentSum, currentNumber) {
    return currentSum + currentNumber
}, 0)


const price = ref(1000);
const quantity = ref(0);

const totalPrice = computed(() => {
    return price.value * quantity.value
})

function decreaseQuantity() {
   if(quantity.value > 0) {
    quantity.value--
   }
}

function increaseQuantity() {
    quantity.value++
}

</script>

<template>
    <div>
    <h2>Тестовый товар</h2>
        <p>Цена: {{ price }}</p>
        <div>
            <button @click="decreaseQuantity">-</button>
            <span>{{ quantity }}</span>
            <button @click="increaseQuantity">+</button>
        </div>
        <h3>Итого: {{ totalPrice }}</h3>
    </div>
</template>