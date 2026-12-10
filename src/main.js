// 引入 Vue 的 createApp，用來建立 Vue 應用程式
import { createApp } from 'vue'
import zhTw from 'element-plus/es/locale/lang/zh-tw'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
// 引入主要畫面
import App from './App.vue'
import router from './router/router.js'
// 引入 Element Plus
import ElementPlus from 'element-plus'
// 引入 Element Plus 的 CSS 樣式
import 'element-plus/dist/index.css'
// 建立 Vue 應用程式
const app = createApp(App)
// 使用 Vue Router
app.use(router)
// 使用 Element Plus
app.use(ElementPlus, { locale: zhTw })
// 放在 app.mount() 之前
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}
// 將 Vue 應用程式掛載到 HTML 的 #app
app.mount('#app')


