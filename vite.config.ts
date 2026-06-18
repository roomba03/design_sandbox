// Vite configuration file enabling React and Tailwind CSS plugins.
// -- this file tells Vite which plugins to use when building the app.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
