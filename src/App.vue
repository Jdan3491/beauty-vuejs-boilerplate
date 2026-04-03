<template>
  <div class="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
    <!-- Error Boundary simulato (Vue ha onErrorCaptured, ma a livello UI di solito si fa con un componente ad hoc o qui a root) -->
    <div v-if="globalError" class="p-4 bg-red-100 text-red-700 text-center" role="alert">
      <p class="font-bold">Si è verificato un errore imprevisto:</p>
      <p>{{ globalError.message }}</p>
      <button @click="clearError" class="mt-2 text-sm underline">Riprova</button>
    </div>

    <!-- Router View gestisce le pagine, keep-alive può essere utile per le performance -->
    <RouterView v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </RouterView>
  </div>
</template>

<script setup lang="ts">
import { onErrorCaptured, ref } from 'vue'

const globalError = ref<Error | null>(null)

// Gestione errori globale (Error Boundary)
onErrorCaptured((err: unknown) => {
  const error = err instanceof Error ? err : new Error(String(err))
  console.error('[Global Error Caught]:', error)
  globalError.value = error
  return false // Ferma la propagazione dell'errore
})

const clearError = () => {
  globalError.value = null
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
