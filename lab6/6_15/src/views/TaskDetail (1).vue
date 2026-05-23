<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useTodosStore } from '../stores/todos.js'

const route = useRoute()
const store = useTodosStore()
const todo = computed(() => store.getById(route.params.id))
</script>

<template>
    <div v-if="todo">
        <h1>Task #{{ todo.id }}</h1>
        <p class="row"><span class="label">Title:</span> {{ todo.title }}</p>
        <p class="row">
            <span class="label">Status:</span>
            <span :class="todo.completed ? 'done' : 'pending'">
                {{ todo.completed ? 'Completed' : 'Pending' }}
            </span>
        </p>
        <div class="actions">
            <router-link :to="`/task/${todo.id}/complete`" class="btn">
                Toggle complete
            </router-link>
            <router-link :to="`/task/${todo.id}/delete`" class="btn danger">
                Delete
            </router-link>
        </div>
    </div>
    <div v-else class="not-found">
        <h1>Task not found</h1>
        <router-link to="/" class="back">Back to list</router-link>
    </div>
</template>

<style scoped>
h1 {
    margin: 0 0 22px;
    font-size: 26px;
    color: #374151;
    font-weight: 500;
}
.row {
    margin: 10px 0;
    color: #374151;
    font-size: 15px;
}
.label {
    font-weight: bold;
    color: #6b7280;
    display: inline-block;
    min-width: 70px;
}
.done {
    color: #10b981;
}
.pending {
    color: #f59e0b;
}
.actions {
    display: flex;
    gap: 10px;
    margin-top: 22px;
}
.btn {
    padding: 9px 18px;
    background: #3b82f6;
    color: white;
    text-decoration: none;
    border-radius: 4px;
    font-size: 14px;
    font-weight: 500;
}
.btn:hover {
    background: #2563eb;
}
.btn.danger {
    background: #ef4444;
}
.btn.danger:hover {
    background: #dc2626;
}
.not-found {
    color: #6b7280;
}
.back {
    color: #3b82f6;
}
</style>
