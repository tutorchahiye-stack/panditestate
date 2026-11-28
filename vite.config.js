import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Copying a zip/raw upload into public/ locks the file on Windows and crashes the watcher
    watch: { ignored: ['**/public/images/**', '**/*.zip', '**/*.rar', '**/*.crdownload', '**/*.tmp'] },
    proxy: Object.fromEntries(['/api', '/uploads', '/sitemap.xml', '/robots.txt'].map((p) => [p, 'http://localhost:3001'])),
  },
})
