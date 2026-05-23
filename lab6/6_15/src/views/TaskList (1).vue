<script setup>
import { useTodosStore } from '../stores/todos.js'

const store = useTodosStore()
</script>

<template>
    <h1>Tasks</h1>
    <p v-if="store.todos.length === 0" class="empty">
        Пока ничего нет. <router-link to="/add">Добавить задачу</router-link>
    </p>
    <ul v-else class="list">
        <li
            v-for="t in store.todos"
            :key="t.id"
            class="item"
            :class="{ done: t.completed }"
        >
            <router-link :to="`/task/${t.id}`" class="link">
                <span class="id">#{{ t.id }}</span>
                <span class="title">{{ t.title }}</span>
                <span v-if="t.completed" class="status">✓ done</span>
            </router-link>
        </li>
    </ul>
</template>

<style scoped>
h1 {
    margin: 0 0 22px;
    font-size: 26px;
    color: #374151;
    font-weight: 500;
}
.empty {
    color: #6b7280;
    font-size: 14px;
}
.empty a {
    color: #3b82f6;
}
.list {
    list-style: none;
    padding: 0;
    margin: 0;
}
.item {
    margin-bottom: 8px;
}
.link {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    background: #f9fafb;
    border-radius: 6px;
    text-decoration: none;
    color: #374151;
    font-size: 14px;
}
.link:hover {
    background: #f3f4f6;
}
.id {
    color: #9ca3af;
    font-weight: bold;
    min-width: 30px;
}
.title {
    flex: 1;
}
.item.done .title {
    text-decoration: line-through;
    color: #9ca3af;
}
.status {
    color: #10b981;
    font-size: 12px;
}
</style>
