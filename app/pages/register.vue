<script setup lang="ts">
definePageMeta({ layout: 'auth' })

const auth = useAuthStore()
const router = useRouter()

const first_name = ref('')
const last_name = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)

const handleRegister = async () => {
  try {
    loading.value = true

    await auth.register({
      first_name: first_name.value,
      last_name: last_name.value,
      email: email.value,
      password: password.value,
    })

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
    <h1>Create Account</h1>
    <p>Start your coding journey with EduCode.</p>

<form class="form" @submit.prevent="handleRegister">
  <input v-model="first_name" placeholder="First name" />
  <input v-model="last_name" placeholder="Last name" />
  <input v-model="email" type="email" placeholder="Email" />
  <input v-model="password" type="password" placeholder="Password" />
  <button class="btn btn-primary" :disabled="loading">
    {{ loading ? 'Creating...' : 'Create Account' }}
  </button>
</form>

    <p class="helper-text">
      Already have an account?
      <NuxtLink to="/login">Login</NuxtLink>
    </p>
  </section>
</template>