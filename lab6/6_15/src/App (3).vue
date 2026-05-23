<template>
    <div class="app">
        <nav class="nav">
            <router-link to="/">Tasks</router-link>
            <router-link to="/add">Add</router-link>
            <router-link to="/about">About</router-link>
        </nav>
        <main class="main">
            <router-view />
        </main>
    </div>
</template>

<style>
body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: #f5f6f8;
}
button {
    font-family: inherit;
}
</style>

<style scoped>
.app {
    min-height: 100vh;
}
.nav {
    background: white;
    padding: 14px 24px;
    display: flex;
    gap: 22px;
    border-bottom: 1px solid #e5e7eb;
}
.nav a {
    text-decoration: none;
    color: #374151;
    font-weight: 500;
    font-size: 14px;
    padding: 4px 8px;
    border-radius: 4px;
}
.nav a:hover {
    background: #f3f4f6;
}
.nav a.router-link-exact-active {
    color: #3b82f6;
    background: #eff6ff;
}
.main {
    max-width: 620px;
    margin: 30px auto;
    background: white;
    padding: 30px 35px;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}
</style>
