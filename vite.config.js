import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],

  // 代理設定
  server: {
    proxy: {
      '/EMSUser': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/EMSEmployee': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      }
      ,
      '/EmployeeSalary': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/EmployeeJoinEmployeeSalary': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      "/EmployeePosition":{
         target: 'http://localhost:8080',
        changeOrigin: true,
      }
    }
  }
})