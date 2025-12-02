// frontend/vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],

  // 关键：确保 Vercel 能正确找到资源
  base: '/',                     // 部署到根路径（Vercel 默认就是这个）

  resolve: {
    alias: {
      // 可选：方便你用 @ 导入 src 下的文件
      '@': path.resolve(__dirname, './src'),
    },
  },

  build: {
    outDir: 'dist',              // 输出目录必须是 dist（Vercel 静态构建默认读取）
    assetsDir: 'assets',         // 静态资源文件夹
    sourcemap: true,             // 生产环境建议开启，便于调试
    rollupOptions: {
      output: {
        // 可选：优化分包（大项目推荐）
        manualChunks: {
          vendor: ['react', 'react-dom', 'wagmi', 'viem'],
          rainbowkit: ['@rainbow-me/rainbowkit'],
        },
      },
    },
  },

  // 防止某些旧插件报错
  optimizeDeps: {
    include: ['react', 'react-dom', 'wagmi', 'viem'],
  },

  server: {
    port: 5173,
    host: true,                  // 本地开发支持 0.0.0.0 访问
  },
})