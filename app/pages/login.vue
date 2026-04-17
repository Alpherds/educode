<script setup lang="ts">
definePageMeta({ layout: 'auth' })

const auth = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const loading = ref(false)

const handleLogin = async () => {
  try {
    loading.value = true
    await auth.login(email.value, password.value)
    router.push('/dashboard')
  } catch (err: any) {
    alert(err.message)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="auth-card">
    <h1>Login</h1>
    <p>Welcome back to EduCode.</p>

<form class="form" @submit.prevent="handleLogin">
  <input v-model="email" type="email" placeholder="Email" />
  <input v-model="password" type="password" placeholder="Password" />
  <button class="btn btn-primary">
    {{ loading ? 'Logging in...' : 'Login' }}
  </button>
</form>

    <p class="helper-text">
      No account yet?
      <NuxtLink to="/register">Create one</NuxtLink>
    </p>
  </section>
</template>