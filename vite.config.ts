import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  //base: '/promotion/',
  plugins: [react()],
  css:{
    preprocessorOptions:{
      scss: {
      api: 'modern-compiler', // ⚡ 최신 Sass API 사용
      },
    },
  },
})
