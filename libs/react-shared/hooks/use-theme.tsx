'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { config } from '@config'
import { 
  type Theme, 
  type ThemeState,
  applyThemeToDocument,
  getStoredThemeState,
  saveThemeState
} from '@libs/ui/themes'

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
  theme: config.app.theme.defaultTheme,
  setTheme: () => null,
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  defaultTheme = config.app.theme.defaultTheme,
  storageKey = config.app.theme.storageKey,
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(defaultTheme)

  useEffect(() => {
    // Try to get stored preferences
    const stored = getStoredThemeState(storageKey)

    if (stored) {
      if (stored.theme !== theme) {
        setTheme(stored.theme)
      }
    } else {
      // No stored preferences, use config defaults and save them
      const defaultState: ThemeState = {
        theme: defaultTheme,
      }

      if (defaultTheme !== theme) {
        setTheme(defaultTheme)
      }

      // Save defaults to localStorage
      saveThemeState(storageKey, defaultState)
    }
  }, [storageKey, defaultTheme]) // Include all dependencies

  useEffect(() => {
    // Apply theme to document
    applyThemeToDocument(theme)

    // Save to localStorage
    saveThemeState(storageKey, { theme })
  }, [theme, storageKey])

  const value = {
    theme,
    setTheme,
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)

  if (context === undefined)
    throw new Error('useTheme must be used within a ThemeProvider')

  return context
}
