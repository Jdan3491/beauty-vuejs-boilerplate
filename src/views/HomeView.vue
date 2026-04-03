<template>
  <div class="p-8 max-w-4xl mx-auto space-y-6">
    <header class="flex justify-between items-center pb-4 border-b border-gray-200 dark:border-gray-700">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-gray-100">Vue 3 Boilerplate</h1>
      <button 
        @click="toggleDark()"
        class="px-4 py-2 bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-md transition-colors"
        aria-label="Toggle Dark Mode"
      >
        {{ isDark ? 'Light Mode' : 'Dark Mode' }}
      </button>
    </header>

    <main>
      <div 
        v-if="appStore.isLoading" 
        class="text-blue-500 animate-pulse"
        role="status"
        aria-live="polite"
      >
        Caricamento in corso...
      </div>
      <div v-else class="space-y-4">
        <p class="text-lg text-gray-700 dark:text-gray-300">
          Benvenuto nel tuo nuovo boilerplate. Lo stato globale indica che l'app è pronta (isReady: {{ appStore.isReady }}).
        </p>
        <button 
          @click="simulateLoading"
          class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
        >
          Simula Caricamento
        </button>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useAppStore } from '../stores/app.store'
import { useTheme } from '../composables/useTheme'

const appStore = useAppStore()
const { isDark, toggleDark } = useTheme()

// Azione di simulazione async per mostrare lo stato
const simulateLoading = async (): Promise<void> => {
  appStore.setLoading(true)
  try {
    await new Promise(resolve => setTimeout(resolve, 1500))
  } catch (error) {
    console.error('Errore durante la simulazione:', error)
  } finally {
    appStore.setLoading(false)
  }
}
</script>
