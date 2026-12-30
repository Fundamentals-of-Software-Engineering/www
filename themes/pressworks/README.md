# Pressworks theme

FOSE uses this Tailwind CSS 3 theme for its editorial headings, ink grid, page widths, actions, light and dark palettes, keyboard focus, and reduced-motion support.

To reuse it, copy this directory, install `@tailwindcss/typography`, import `preset.js` in your Tailwind configuration, and add it to `presets`. Point your Tailwind stylesheet entry at `theme.css`. Set your own content paths so Tailwind includes the classes you use.

The theme uses Satoshi and Cabinet Grotesk when available. Set `data-theme="dark"` on the document element to switch palettes. Use `bg-ink text-paper` for panels that stay dark in both modes. Add `intro-sequence` to a wrapper for staggered entrances.

The FOSE name, book artwork, logo, podcast data, and articles live outside this theme.
