<script setup lang="ts">
const supabase = useSupabase()

const status = ref('Checking connection...')
const details = ref('')

onMounted(async () => {
  try {
    const { data, error } = await supabase.from('worlds').select('*').limit(1)

    if (error) {
      status.value = 'Supabase connected, but query failed.'
      details.value = error.message
      return
    }

    status.value = 'Supabase connected successfully.'
    details.value = JSON.stringify(data, null, 2)
  } catch (err) {
    status.value = 'Supabase connection failed.'
    details.value = err instanceof Error ? err.message : 'Unknown error'
  }
})
</script>

<template>
  <section class="card">
    <p class="eyebrow">Connection Test</p>
    <h1>{{ status }}</h1>
    <pre>{{ details }}</pre>
  </section>
</template>