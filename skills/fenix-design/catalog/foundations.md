# Foundations and templates

The base, theming and glass tools, hooks and complete templates.

Generated from registry.json by scripts/build-catalog.mjs. Do not edit by hand.

## Base, theming, glass and hooks

- `base`: Fenix UI tokens for color, typography, spacing, radius, shadows, materials and springs.
- `theme-script`: Applies the saved theme before the page first paints, with no color flash.
- `theme-customizer`: Panel to pick primary color, grays, corners and font, with live preview and CSS export.
- `palette`: Generates 12-step scales in OKLCH, checks contrast and builds the CSS for a theme.
- `liquid-glass`: Turns the app into iOS and macOS style liquid glass: real refraction on bars, menus and controls, calm content surfaces, wallpapers that follow the theme color, presets, glass controls, floating bars and solid fallbacks.
- `glass-optics`: Glass model: refractive index, thickness, bevel and dispersion, with refraction maps for every size and presets.
- `use-glass-filter`: Hook for refraction support, reduced transparency, dark theme, element size and glass map.
- `glass-surface`: Glass surface with refraction, dispersion and glare in Chromium, and blur with a rim in other browsers.
- `use-mobile`: Hook that tells whether the screen is narrower than 768 px.
- `use-pointer-vars`: Writes the pointer position to CSS variables.
- `use-canvas-loop`: Hook for animated canvases: sizing with density up to 2, paused offscreen and in hidden tabs, a single frame with reduced motion.
- `use-text-stream`: Hook that reveals text word by word, with stop and respect for reduced motion.
- `template-link`: Shared base for templates: base path, internal links and navigation without reloads.

## Full templates

- `template-startup`: SaaS marketing site: home, pricing, changelog, blog with article, contact and sign in.
- `template-workspace`: SaaS app: overview, customers with details, integrations and webhooks, billing and settings.
- `template-store`: E-commerce: home, category, product, checkout, customer area and returns with a shared cart.
- `template-bank`: Fintech app: account, cards, payments and exchange, investments and invoices, with bottom tabs on mobile.
- `template-assistant`: AI app: full-page chat, images, agents, voice and usage with a narrow sidebar.
- `template-creator`: Social and media: feed with stories, profile, explore, podcasts and videos, stats.
