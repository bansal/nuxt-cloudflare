<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-screen">
    <header class="border-b border-default bg-default">
      <UContainer class="flex items-center gap-2 py-3">
        <UButton
          to="/"
          variant="link"
          color="primary"
          class="mr-auto font-bold"
        >
          Sandbox Runner
        </UButton>
        <UButton to="/" variant="ghost" color="neutral">
          Home
        </UButton>
        <UButton to="/about" variant="ghost" color="neutral">
          About
        </UButton>
      </UContainer>
    </header>
    <main>
      <RouterView />
    </main>
  </div>
</template>
