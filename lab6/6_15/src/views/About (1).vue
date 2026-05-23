<template>
    <h1>О нас</h1>
    <p>
        Это учебное SPA-приложение TodoList, написанное на Vue 3 с использованием Vue Router 4 и Pinia.
    </p>
    <p>
        Стейт хранится в Pinia store, изменения проходят через actions. Сохранение в LocalStorage происходит из action <code>save()</code>.
    </p>
    <ul>
        <li><code>/</code> — список задач</li>
        <li><code>/add</code> — добавление задачи</li>
        <li><code>/task/:id</code> — карточка задачи</li>
        <li><code>/task/:id/complete</code> — переключение статуса</li>
        <li><code>/task/:id/delete</code> — удаление задачи</li>
        <li><code>/about</code> — эта страница</li>
    </ul>
</template>

<style scoped>
h1 {
    margin: 0 0 22px;
    font-size: 26px;
    color: #374151;
    font-weight: 500;
}
p {
    color: #4b5563;
    line-height: 1.6;
    font-size: 14px;
}
ul {
    color: #4b5563;
    font-size: 14px;
    padding-left: 20px;
}
li {
    padding: 3px 0;
}
code {
    background: #f3f4f6;
    padding: 2px 6px;
    border-radius: 3px;
    font-family: 'SF Mono', Monaco, Consolas, monospace;
    font-size: 13px;
    color: #be185d;
}
</style>
