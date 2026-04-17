<script setup lang="ts">
definePageMeta({
  layout: 'auth',
})
</script>

<template>
  <section class="auth-card">
    <h1>Create Account</h1>
    <p>Start your coding journey with EduCode.</p>

    <form class="form">
      <input type="text" placeholder="First name" />
      <input type="text" placeholder="Last name" />
      <input type="email" placeholder="Email address" />
      <input type="password" placeholder="Password" />
      <button type="button" class="btn btn-primary">Create Account</button>
    </form>

    <p class="helper-text">
      Already have an account?
      <NuxtLink to="/login">Login</NuxtLink>
    </p>
  </section>
</template>