const BASE_URL = 'https://jsonplaceholder.typicode.com'

export async function fetchTodos() {
    const res = await fetch(`${BASE_URL}/todos?userId=1&_limit=5`)
    if (!res.ok) throw new Error('Failed to fetch todos')
    return res.json()
}

export async function createTodo(title) {
    const res = await fetch(`${BASE_URL}/todos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, completed: false, userId: 1 })
    })
    if (!res.ok) throw new Error('Failed to create todo')
    return res.json()
}

export async function updateTodo(id, updates) {
    const res = await fetch(`${BASE_URL}/todos/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
    })
    if (!res.ok) throw new Error('Failed to update todo')
    return res.json()
}

export async function deleteTodo(id) {
    const res = await fetch(`${BASE_URL}/todos/${id}`, {
        method: 'DELETE'
    })
    if (!res.ok) throw new Error('Failed to delete todo')
    return true
}
