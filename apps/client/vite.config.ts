import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  process.env = { ...process.env, ...loadEnv(mode, process.cwd(), '') }
  return {
    plugins: [tsconfigPaths(), react()],
    server: {
      port: process.env.DEV_PORT ? parseInt(process.env.DEV_PORT) : undefined,
    },
    preview: {
      port: process.env.DEV_PORT ? parseInt(process.env.DEV_PORT) : undefined,
    },
  }
})
