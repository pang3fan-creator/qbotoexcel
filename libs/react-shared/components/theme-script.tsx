import { config } from '@config'
import { ALL_THEME_CLASSES } from '@libs/ui/themes'

/**
 * Inline script that applies the stored theme before React hydrates.
 * Must be placed in <head> to prevent flash of wrong theme.
 */
export function ThemeScript() {
  const script = `
    (function() {
      try {
        var storageKey = '${config.app.theme.storageKey}';
        var defaultTheme = '${config.app.theme.defaultTheme}';
        var allThemeClasses = ${JSON.stringify(ALL_THEME_CLASSES)};
        var theme = defaultTheme;
        try {
          var stored = localStorage.getItem(storageKey);
          if (stored) {
            var parsed = JSON.parse(stored);
            if (parsed.theme) theme = parsed.theme;
          }
        } catch (e) {}
        var root = document.documentElement;
        root.classList.remove.apply(root.classList, allThemeClasses);
        if (theme === 'dark') {
          root.classList.add('dark');
        }
      } catch (error) {}
    })();
  `

  return (
    <script
      dangerouslySetInnerHTML={{ __html: script }}
      suppressHydrationWarning={true}
    />
  )
}
