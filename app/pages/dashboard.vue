<template>
  <section>
    <div class="section-header">
      <div>
        <p class="eyebrow">Player Dashboard</p>
        <h1>Welcome, Player</h1>
      </div>
    </div>

    <div class="stats-grid">
      <div class="card">
        <p class="card-label">Level</p>
        <h2>1</h2>
      </div>
      <div class="card">
        <p class="card-label">XP</p>
        <h2>0</h2>
      </div>
      <div class="card">
        <p class="card-label">Lives</p>
        <h2>5</h2>
      </div>
    </div>

    <div class="card">
      <p class="card-label">Next Step</p>
      <h3>Enter the World Map</h3>
      <NuxtLink to="/world" class="btn btn-primary">Open World</NuxtLink>
    </div>
  </section>
</template>