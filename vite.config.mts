import deno from '@deno/vite-plugin'
import { sentrySvelteKit, } from '@sentry/sveltekit'
import { enhancedImages, } from '@sveltejs/enhanced-img'
import { sveltekit, } from '@sveltejs/kit/vite'
import tailwindcss from '@tailwindcss/vite'
import { FileSystemIconLoader, } from 'unplugin-icons/loaders'
import Icons from 'unplugin-icons/vite'
import { defineConfig, } from 'vite'

export default defineConfig({
  cacheDir: 'node_modules/.vite',
  plugins: [
    sentrySvelteKit({
      org: 'afonso-graca',
      project: 'afonsograca',
      authToken: Deno.env.get('SENTRY_AUTH_TOKEN',),
    },),
    deno(),
    tailwindcss(),
    enhancedImages(),
    sveltekit(),
    Icons({
      compiler: 'svelte',
      customCollections: {
        assets: FileSystemIconLoader('./src/lib/assets',),
      },
    },),
  ],
},)
