
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import glsl from 'vite-plugin-glsl'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    glsl(),
  ],

  build: {
    sourcemap: false,

    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return

          if (
            id.includes('@react-three/') ||
            id.includes('/three/')
          ) {
            return 'three-vendor'
          }

          if (id.includes('gsap')) {
            return 'gsap'
          }

          if (id.includes('framer-motion')) {
            return 'framer-motion'
          }
        },
      },
    },
  },
})
