import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' makes the build work on any GitHub Pages URL:
//   https://<user>.github.io/            (user site)
//   https://<user>.github.io/<repo>/     (project site)
export default defineConfig({
  plugins: [react()],
  base: './',
})
