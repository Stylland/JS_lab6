<script setup>
import { ref, onMounted, watch } from 'vue'
import Popup from './components/Popup.vue'
import * as api from './api.js'

const STORAGE_KEY = 'todos'

const todos = ref([])
const newTitle = ref('')
const loading = ref(false)
const error = ref('')

const showDeletePopup = ref(false)
const pendingDeleteId = ref(null)

onMounted(async () => {
    const cached = localStorage.getItem(STORAGE_KEY)
    if (cached) {
        todos.value = JSON.parse(cached)
        return
    }
    try {
        loading.value = true
        const data = await api.fetchTodos()
        todos.value = data
    } catch (e) {
        error.value = 'Failed to load tasks'
    } finally {
        loading.value = false
    }
})

watch(todos, (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
}, { deep: true })

async function add() {
    const title = newTitle.value.trim()
    if (!title) return
    error.value = ''
    try {
        const created = await api.createTodo(title)
        todos.value.push({
            id: Date.now(),
            title: created.title,
            completed: false
        })
        newTitle.value = ''
    } catch (e) {
        error.value = 'Failed to add task'
    }
}

async function toggle(todo) {
    error.value = ''
    try {
        await api.updateTodo(todo.id, { completed: !todo.completed })
        todo.completed = !todo.completed
    } catch (e) {
        error.value = 'Failed to update task'
    }
}

function requestDelete(id) {
    pendingDeleteId.value = id
    showDeletePopup.value = true
}

async function confirmDelete() {
    const id = pendingDeleteId.value
    showDeletePopup.value = false
    if (id === null) return
    error.value = ''
    try {
        await api.deleteTodo(id)
        todos.value = todos.value.filter(t => t.id !== id)
    } catch (e) {
        error.value = 'Failed to delete task'
    } finally {
        pendingDeleteId.value = null
    }
}

function cancelDelete() {
    showDeletePopup.value = false
    pendingDeleteId.value = null
}
</script>

<template>
    <div class="page">
        <div class="card">
            <h1>ToDo List</h1>

            <form class="form" @submit.prevent="add">
                <input
                    v-model="newTitle"
                    type="text"
                    placeholder="New Task"
                    class="input"
                />
                <button type="submit" class="add-btn">Add</button>
            </form>

            <p v-if="error" class="error">{{ error }}</p>
            <p v-if="loading" class="loading">Loading...</p>

            <ul class="list">
                <li
                    v-for="todo in todos"
                    :key="todo.id"
                    class="item"
                    :class="{ done: todo.completed }"
                >
                    <label class="item-label">
                        <input
                            type="checkbox"
                            :checked="todo.completed"
                            @change="toggle(todo)"
                        />
                        <span class="title">{{ todo.title }}</span>
                    </label>
                    <button class="delete" @click="requestDelete(todo.id)" title="Delete">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                        </svg>
                    </button>
                </li>
            </ul>
        </div>

        <Popup v-model="showDeletePopup">
            <div class="confirm">
                <div class="confirm-icon">
                    <svg viewBox="0 0 100 100" width="80" height="80">
                        <circle cx="50" cy="50" r="45" fill="none" stroke="#f8bb86" stroke-width="3"/>
                        <line x1="50" y1="25" x2="50" y2="58" stroke="#f8bb86" stroke-width="6" stroke-linecap="round"/>
                        <circle cx="50" cy="72" r="4" fill="#f8bb86"/>
                    </svg>
                </div>
                <h2 class="confirm-title">Delete?</h2>
                <p class="confirm-text">Please ensure and then confirm!</p>
                <div class="confirm-actions">
                    <button class="btn btn-cancel" @click="cancelDelete">No, cancel!</button>
                    <button class="btn btn-confirm" @click="confirmDelete">Yes, delete it!</button>
                </div>
            </div>
        </Popup>
    </div>
</template>

<style scoped>
.page {
    min-height: 100vh;
    background: #f5f6f8;
    padding: 40px 20px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    box-sizing: border-box;
}
.card {
    max-width: 560px;
    margin: 0 auto;
    background: white;
    border-radius: 10px;
    padding: 30px 35px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}
h1 {
    font-size: 26px;
    color: #4a4a4a;
    margin: 0 0 22px;
    font-weight: 400;
}
.form {
    display: flex;
    gap: 10px;
    margin-bottom: 18px;
}
.input {
    flex: 1;
    padding: 9px 12px;
    border: 1px solid #d0d6dd;
    border-radius: 4px;
    font-size: 14px;
    outline: none;
}
.input:focus {
    border-color: #3b82f6;
}
.add-btn {
    padding: 9px 22px;
    border: none;
    background: #3b82f6;
    color: white;
    border-radius: 4px;
    font-size: 14px;
    cursor: pointer;
    font-weight: 500;
}
.add-btn:hover {
    background: #2563eb;
}
.error {
    color: #dc2626;
    font-size: 13px;
    margin: 8px 0;
}
.loading {
    color: #6b7280;
    font-size: 13px;
    margin: 8px 0;
}
.list {
    list-style: none;
    padding: 0;
    margin: 0;
}
.item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 14px;
    border-radius: 6px;
    background: #f9fafb;
    margin-bottom: 8px;
}
.item-label {
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
    flex: 1;
}
.item-label input[type="checkbox"] {
    width: 16px;
    height: 16px;
    cursor: pointer;
}
.title {
    font-size: 14px;
    color: #374151;
}
.item.done .title {
    text-decoration: line-through;
    color: #9ca3af;
}
.delete {
    background: none;
    border: none;
    color: #ef4444;
    cursor: pointer;
    padding: 4px;
    display: flex;
    align-items: center;
}
.delete:hover {
    color: #dc2626;
}

.confirm {
    text-align: center;
}
.confirm-icon {
    margin-bottom: 16px;
}
.confirm-title {
    margin: 0 0 8px;
    font-size: 28px;
    color: #595959;
    font-weight: 600;
}
.confirm-text {
    margin: 0 0 22px;
    color: #545454;
    font-size: 14px;
}
.confirm-actions {
    display: flex;
    gap: 12px;
    justify-content: center;
}
.btn {
    padding: 10px 22px;
    border: none;
    border-radius: 4px;
    font-size: 14px;
    cursor: pointer;
    font-weight: 500;
}
.btn-cancel {
    background: #aab4be;
    color: white;
}
.btn-cancel:hover {
    background: #919ba6;
}
.btn-confirm {
    background: #3b82f6;
    color: white;
}
.btn-confirm:hover {
    background: #2563eb;
}
</style>
