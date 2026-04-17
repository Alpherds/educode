<script setup lang="ts">
definePageMeta({
  layout: 'auth',
})
</script>

<template>
  <section class="auth-card">
    <h1>Login</h1>
    <p>Welcome back to EduCode.</p>

    <form class="form">
      <input type="email" placeholder="Email address" />
      <input type="password" placeholder="Password" />
      <button type="button" class="btn btn-primary">Login</button>
    </form>

    <p class="helper-text">
      No account yet?
      <NuxtLink to="/register">Create one</NuxtLink>
    </p>
  </section>
</template>