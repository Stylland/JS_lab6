import { defineStore } from 'pinia'

const STORAGE_KEY = 'todos'

export const useTodosStore = defineStore('todos', {
    state: () => {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
        return {
            todos: stored,
            nextId: stored.length > 0 ? Math.max(...stored.map(t => t.id)) + 1 : 1
        }
    },

    getters: {
        getById: (state) => (id) => state.todos.find(t => t.id === Number(id))
    },

    actions: {
        addTodo(title) {
            const todo = { id: this.nextId++, title, completed: false }
            this.todos.push(todo)
            this.save()
            return todo
        },

        deleteTodo(id) {
            const idx = this.todos.findIndex(t => t.id === Number(id))
            if (idx === -1) return false
            this.todos.splice(idx, 1)
            this.save()
            return true
        },

        toggleTodo(id) {
            const todo = this.todos.find(t => t.id === Number(id))
            if (!todo) return false
            todo.completed = !todo.completed
            this.save()
            return true
        },

        save() {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.todos))
        }
    }
})
