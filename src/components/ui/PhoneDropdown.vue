<script setup>
import { ref } from 'vue';

const isOpen = ref(false)
const openedBrand = ref(null)
const selected = ref('Выбрать модель телефона')

const phones = [
    {
        brand: 'iPhone',
        models: ['iPhone 15', 'iPhone 14']
    },
    {
        brand: 'Xiaomi',
        models: ['Xiaomi 15', 'Xiaomi redmi 12C']
    },
    {
        brand: 'Samsung',
        models: ['Samsung galaxy tab', 'Samsung 14']
    },
]

function toggleDropdown() {
    isOpen.value = !isOpen.value
}

function toggleBrand(brand){
    openedBrand.value = openedBrand.value === brand ? null : brand
}

function selectModel(model){
    selected.value = model;
    isOpen.value = false;
    openedBrand.value = null;
}


</script>

<template>
    <div class="dropdown">
        <button class="dropdown-btn" @click="toggleDropdown">
            {{ selected }}
        </button>
        <span class="dropdown-arrow" :class="{ rotate: isOpen }">➝</span>

        <div class='dropdown-menu' v-if="isOpen">
            <div class='brand' v-for='phone in phones' :key='phone.brand'>
            <span class="dropdown-arrow" :class="{ rotate: openedBrand === phone.brand }">➝</span>
                <div class="brand-title" @click="toggleBrand(phone.brand)">
                    {{phone.brand}}
                </div>
                <div class='models' v-if="openedBrand === phone.brand">
                    <div class='model' @click="selectModel(model)"  v-for='model in phone.models' :key='model'>
                        {{model}}
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.dropdown-btn{
    cursor: pointer;
}

.brand-title{
    cursor: pointer;
}

.dropdown-arrow {
    display: inline-block;
}

.model{
    cursor: pointer;
}

.rotate {
    transform: rotate(90deg);
    transition: 0.2s;
}
</style>