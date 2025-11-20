import tailwindcss from '@tailwindcss/vite'
import { sveltekit, } from '@sveltejs/kit/vite'
import { defineConfig, } from 'vite'

export default defineConfig({
  cacheDir: 'node_modules/.vite',
  plugins: [tailwindcss(), sveltekit(),],
},)
