import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
  // State
  const isLoading = ref<boolean>(false)
  const appVersion = ref<string>('1.0.0')

  // Getters
  const isReady = computed<boolean>(() => !isLoading.value)

  // Actions
  function setLoading(state: boolean) {
    isLoading.value = state
  }

  return {
    isLoading,
    appVersion,
    isReady,
    setLoading
  }
})
