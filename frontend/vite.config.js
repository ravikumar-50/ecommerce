import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    esbuildOptions: {
      sourcemap: false, // Prevents esbuild from loading/processing sourcemaps for external dependencies
    },
  },
  esbuild: {
    sourcemap: false, // Disables sourcemaps for project code bundling
  },
})
