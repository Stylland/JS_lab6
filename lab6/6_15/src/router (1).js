import { createRouter, createWebHistory } from 'vue-router'
import TaskList from './views/TaskList.vue'
import AddTask from './views/AddTask.vue'
import TaskDetail from './views/TaskDetail.vue'
import DeleteTask from './views/DeleteTask.vue'
import CompleteTask from './views/CompleteTask.vue'
import About from './views/About.vue'

const routes = [
    { path: '/', component: TaskList },
    { path: '/add', component: AddTask },
    { path: '/task/:id', component: TaskDetail },
    { path: '/task/:id/delete', component: DeleteTask },
    { path: '/task/:id/complete', component: CompleteTask },
    { path: '/about', component: About }
]

export default createRouter({
    history: createWebHistory(),
    routes
})
