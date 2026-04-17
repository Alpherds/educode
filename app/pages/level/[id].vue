<script setup lang="ts">
const route = useRoute()
const levelId = computed(() => route.params.id)
</script>

<template>
  <section class="level-layout">
    <div class="card">
      <p class="eyebrow">Level {{ levelId }}</p>
      <h1>Open the Gate</h1>
      <p>
        Write code that prints the correct word to open the gate.
      </p>
    </div>

    <div class="level-grid">
      <div class="card">
        <h2>Code Editor</h2>
        <textarea class="code-editor">print("OPEN")</textarea>
        <button class="btn btn-primary">Run Code</button>
      </div>

      <div class="card">
        <h2>Scene</h2>
        <div class="scene-box">Gate Closed</div>
      </div>
    </div>
  </section>
</template>