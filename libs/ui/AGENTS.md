# AGENTS.md

## Overview

QBOtoExcel UI Library - A pure CSS design system built on shadcn/ui standards. Provides CSS variables, chart colors, and gradients on a single **Claude** color theme with toggleable light/dark modes. Zero dependencies.

## Setup Commands

```bash
# Import styles in your CSS file
# In globals.css or main.css:
@import "../../../libs/ui/styles/index.css";

# No additional installation needed - pure CSS
```

## Code Style

- Pure CSS with CSS variables following shadcn/ui conventions
- TypeScript utilities for theme management in `themes.ts`
- Claude theme variables hosted in `:root` (light) and `.dark` (dark mode)
- OKLCH color space for better color consistency
- Tailwind CSS utility integration

## Usage Examples

### Basic Theme Setup

```javascript
// Toggle dark mode (adds/removes 'dark' class on document root)
document.documentElement.classList.add('dark')
// The Claude color theme is always applied via :root / .dark variables
```

### Next.js Integration

```css
/* app/globals.css */
@import "../../../libs/ui/styles/index.css";
```

```tsx
// Use standard shadcn/ui classes
<button className="bg-primary text-primary-foreground">Button</button>
<div className="bg-chart-1 text-chart-1-foreground">Chart Element</div>
```

### Nuxt.js Integration

```css
/* assets/css/main.css */
@import "../../../libs/ui/styles/index.css";
```

```vue
<template>
  <button class="bg-primary text-primary-foreground">Button</button>
  <div class="bg-gradient-chart-warm">Gradient Background</div>
</template>
```

## Common Tasks

### Use Chart Colors
```css
/* 5 chart colors with transparency variants */
.bg-chart-1, .bg-chart-2, .bg-chart-3, .bg-chart-4, .bg-chart-5
.bg-chart-1-10, .bg-chart-1-15  /* 10%, 15% opacity */
```

### Apply Gradients
```css
.bg-gradient-chart-warm   /* Theme-aware warm gradient */
.bg-gradient-chart-cool   /* Theme-aware cool gradient */
.text-gradient-chart-warm /* Gradient text effect */
```

## Testing Instructions

```bash
# Test theme
# 1. Load application
# 2. Toggle between light/dark modes
# 3. Verify CSS variables are applied correctly

# Visual verification
# Check gradient backgrounds render properly
# Verify chart colors have sufficient contrast
# Test theme persistence across page reloads
```

## Troubleshooting

### Theme Not Applied
- Ensure CSS import path is correct: `@import "../../../libs/ui/styles/index.css"`
- Verify theme file exists in `libs/ui/styles/themes/`
- Confirm the `dark` class is toggled on document root for dark mode

### Missing Chart Colors
- Use predefined chart color classes: `.bg-chart-1` through `.bg-chart-5`
- For custom colors, add to theme CSS variables: `--chart-6`, `--chart-7`, etc.

### Gradient Issues
- Ensure gradient CSS variables are defined in theme files
- Use `var(--gradient-chart-warm)` in custom CSS
- Check OKLCH color format is valid

## Architecture Notes

- **Pure CSS**: No JavaScript runtime, just CSS variables and classes
- **shadcn/ui Compatible**: Uses standard CSS variable naming conventions
- **Single Theme**: Claude color scheme is the default, applied via `:root` / `.dark`
- **Light/Dark Modes**: Toggleable via the `dark` class
- **Color Science**: OKLCH color space for perceptual uniformity
- **Monorepo Ready**: Designed for shared usage across TanStack Start apps
