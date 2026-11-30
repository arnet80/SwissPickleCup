import { defineConfig } from 'vite'
import packageJson from './package.json' with { type: 'json' }

export default defineConfig({
  base: '/SwissPickleCup/',
  define: {
    __APP_VERSION__: JSON.stringify(packageJson.version),
  },
})
