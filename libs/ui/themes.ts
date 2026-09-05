// Theme management module for consistent theme handling across the application
// Claude is the single color theme; light/dark modes are toggleable.
export type Theme = 'light' | 'dark'

export interface ThemeState {
  theme: Theme
}

// Available theme modes (light/dark)
export const THEMES: readonly Theme[] = ['light', 'dark'] as const

// Theme class mappings
export const THEME_CLASSES = {
  light: '',  // light is default, no class needed
  dark: 'dark',
} as const

// All possible theme-related classes for cleanup
export const ALL_THEME_CLASSES = [
  'light',
  'dark',
] as const

/**
 * Apply theme class to document root
 * @param theme - Theme mode (light/dark)
 */
export function applyThemeToDocument(theme: Theme): void {
  if (typeof document === 'undefined') return

  const root = document.documentElement

  // Remove all existing theme classes
  root.classList.remove(...ALL_THEME_CLASSES)

  // Apply theme class (only dark needs explicit class)
  if (theme === 'dark') {
    root.classList.add(THEME_CLASSES.dark)
  }
}

/**
 * Get theme state from localStorage
 * @param storageKey - Storage key for theme preferences
 * @returns ThemeState or null if not found/invalid
 */
export function getStoredThemeState(storageKey: string): ThemeState | null {
  if (typeof localStorage === 'undefined') return null

  try {
    const stored = localStorage.getItem(storageKey)
    if (!stored) return null

    const parsed = JSON.parse(stored) as ThemeState

    // Validate stored value
    if (THEMES.includes(parsed.theme)) {
      return { theme: parsed.theme }
    }

    return null
  } catch (error) {
    console.warn('Failed to parse stored theme preferences:', error)
    return null
  }
}

/**
 * Save theme state to localStorage
 * @param storageKey - Storage key for theme preferences
 * @param themeState - Theme state to save
 */
export function saveThemeState(storageKey: string, themeState: ThemeState): void {
  if (typeof localStorage === 'undefined') return

  try {
    localStorage.setItem(storageKey, JSON.stringify(themeState))
  } catch (error) {
    console.warn('Failed to save theme preference to localStorage:', error)
  }
}

/**
 * Initialize theme immediately (for preventing flash)
 * This should be called as early as possible, preferably in <head>
 * @param storageKey - Storage key for theme preferences
 * @param defaultTheme - Default theme from config
 */
export function initializeThemeImmediate(
  storageKey: string,
  defaultTheme: Theme
): ThemeState {
  // Try to get stored preferences first
  const stored = getStoredThemeState(storageKey)

  const themeState: ThemeState = stored || {
    theme: defaultTheme,
  }

  // Apply theme immediately
  applyThemeToDocument(themeState.theme)

  // Save defaults if no stored preferences found
  if (!stored) {
    saveThemeState(storageKey, themeState)
  }

  return themeState
}
