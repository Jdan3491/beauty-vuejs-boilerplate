<template>
  <div class="min-h-[50vh] flex flex-col items-center justify-center p-8">
    <h1 class="text-6xl font-bold text-red-500 mb-4">404</h1>
    <p class="text-xl text-gray-700 dark:text-gray-300 mb-8">
      Spiacenti, la pagina che stai cercando non esiste.
    </p>
    <RouterLink 
      to="/" 
      class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
    >
      Torna alla Home
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
// Componente 404
</script>
