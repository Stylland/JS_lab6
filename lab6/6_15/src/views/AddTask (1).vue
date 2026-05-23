<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTodosStore } from '../stores/todos.js'

const router = useRouter()
const store = useTodosStore()
const title = ref('')

function submit() {
    const trimmed = title.value.trim()
    if (!trimmed) return
    store.addTodo(trimmed)
    router.push('/')
}
</script>

<template>
    <h1>Add Task</h1>
    <form @submit.prevent="submit" class="form">
        <input
            v-model="title"
            type="text"
            placeholder="New task"
            autofocus
        />
        <button type="submit" :disabled="!title.trim()">Add</button>
    </form>
</template>

<style scoped>
h1 {
    margin: 0 0 22px;
    font-size: 26px;
    color: #374151;
    font-weight: 500;
}
.form {
    display: flex;
    gap: 10px;
}
input {
    flex: 1;
    padding: 10px 12px;
    border: 1px solid #d0d6dd;
    border-radius: 4px;
    font-size: 14px;
    outline: none;
}
input:focus {
    border-color: #3b82f6;
}
button {
    padding: 10px 22px;
    border: none;
    background: #3b82f6;
    color: white;
    border-radius: 4px;
    font-size: 14px;
    cursor: pointer;
    font-weight: 500;
}
button:disabled {
    background: #9ca3af;
    cursor: not-allowed;
}
button:not(:disabled):hover {
    background: #2563eb;
}
</style>
