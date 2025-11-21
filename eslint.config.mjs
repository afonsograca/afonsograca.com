// @ts-check

import eslint from '@eslint/js'
import svelte from 'eslint-plugin-svelte'
import { defineConfig, globalIgnores, } from 'eslint/config'
import globals from 'globals'
import svelteParser from 'svelte-eslint-parser'
import tseslint from 'typescript-eslint'
import svelteConfig from './svelte.config.js'

const extraFileExtensions = ['.svelte']
export default defineConfig(
  globalIgnores([
    'build/',
    '.svelte-kit/',
    'dist/',
    'node_modules/',
    '.github/',
    '.vscode/',
    '.zed/',
    '**/*.ts',
    '!**/*.svelte.ts',
    '!*.svelte.ts',
  ],),
  eslint.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  svelte.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parser: tseslint.parser,
      parserOptions: {
        projectService: true,
        extraFileExtensions: extraFileExtensions,
      }
    },
  },
  {
    files: ['**/*.svelte', '*.svelte', '**/*.svelte.ts', '*.svelte.ts',],
    languageOptions: {
      parser: svelteParser,
      parserOptions: {
        projectService: true,
        extraFileExtensions: extraFileExtensions,
        parser: tseslint.parser,
        svelteConfig,
      },
    },
  },
  {
    files: ['**/*.svelte.js', '*.svelte.js',],
    ...tseslint.configs.disableTypeChecked,
    languageOptions: {
      parser: svelteParser,
      parserOptions: {
        svelteConfig,
      },
    },
  },
)
