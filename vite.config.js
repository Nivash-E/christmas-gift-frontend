import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'

const backendEnvDir = fileURLToPath(new URL('../backend/', import.meta.url))

export default defineConfig(({ mode }) => {
  const backendPort = loadEnv(mode, backendEnvDir, 'PORT').PORT || '4000'

  return {
    plugins: [react()],
    server: {
      host: '0.0.0.0',
      proxy: {
        '/api': {
          target: `http://127.0.0.1:${backendPort}`,
          changeOrigin: true,
          configure: proxy => {
            proxy.on('proxyReq', proxyReq => {
              proxyReq.setHeader('origin', 'http://localhost:5173');
            });
          }
        }
      }
    }
  }
})
