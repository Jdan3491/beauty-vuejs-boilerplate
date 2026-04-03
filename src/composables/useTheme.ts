import { useDark, useToggle } from '@vueuse/core'

/**
 * Composable per gestire il tema Dark/Light.
 * Utilizza VueUse per sincronizzarsi con le preferenze di sistema e salvare nello storage locale.
 */
export function useTheme() {
  const isDark = useDark()
  const toggleDark = useToggle(isDark)

  return {
    isDark,
    toggleDark
  }
}
