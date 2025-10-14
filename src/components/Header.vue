<template>
    <header class="header shadow" :style="{ backgroundColor: color }">
        <h1 class="header-title">{{ titulo }}</h1>
    </header>
</template>
<script setup>
const props = defineProps({
    titulo: {
        type: String,
        required: true,
        default: 'Título por defecto'
    },
    color: {
        type: String,
        default: 'rgb(44, 62, 80)'
    }
})
</script>
<style scoped>
.header {
    padding: 5rem;
    text-align: center;
    margin-bottom: 3rem;
}
.header-title{
    color:white;
    margin: 0;
    font-size: 3rem;
}
</style>