import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    exclude: ['**/node_modules/**', '**/dist/**']
  },
  define: {
    'process.env.LAUNCH_MODE': JSON.stringify('stub')
  }
})
