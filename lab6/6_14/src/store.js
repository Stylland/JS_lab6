import { ref, watch } from 'vue'

const STORAGE_KEY = 'todos'

const stored = localStorage.getItem(STORAGE_KEY)
export const todos = ref(stored ? JSON.parse(stored) : [])

let nextId = todos.value.length > 0
    ? Math.max(...todos.value.map(t => t.id)) + 1
    : 1

watch(todos, (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
}, { deep: true })

export function getTodo(id) {
    return todos.value.find(t => t.id === Number(id))
}

export function addTodo(title) {
    const todo = { id: nextId++, title, completed: false }
    todos.value.push(todo)
    return todo
}

export function deleteTodo(id) {
    const idx = todos.value.findIndex(t => t.id === Number(id))
    if (idx !== -1) {
        todos.value.splice(idx, 1)
        return true
    }
    return false
}

export function toggleTodo(id) {
    const todo = todos.value.find(t => t.id === Number(id))
    if (todo) {
        todo.completed = !todo.completed
        return true
    }
    return false
}
