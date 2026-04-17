<template>
  <div class="app-shell">
    <header class="topbar">
      <div class="brand">EduCode</div>
      <nav class="nav">
        <NuxtLink to="/">Home</NuxtLink>
        <NuxtLink to="/login">Login</NuxtLink>
        <NuxtLink to="/register">Register</NuxtLink>
      </nav>
    </header>

    <main class="page-container">
      <slot />
    </main>
  </div>
</template>