import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    cssMinify: 'lightningcss',
  },
  css: {
    lightningcss: {
      // Tells LightningCSS that these specific at-rules are valid and should not throw warnings
      customAtRules: {
        theme: 'block',
        tailwind: 'declaration'
      }
    }
  }
});
