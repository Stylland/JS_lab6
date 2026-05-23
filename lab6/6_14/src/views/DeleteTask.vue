<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { deleteTodo } from '../store.js'

const route = useRoute()
const message = ref('')

onMounted(() => {
    deleteTodo(route.params.id)
    message.value = 'Task deleted'
})
</script>

<template>
    <h1 class="message">{{ message }}</h1>
    <router-link to="/" class="back">Back to list</router-link>
</template>

<style scoped>
.message {
    margin: 0 0 22px;
    font-size: 26px;
    color: #ef4444;
    font-weight: 500;
}
.back {
    color: #3b82f6;
    font-size: 14px;
}
</style>
