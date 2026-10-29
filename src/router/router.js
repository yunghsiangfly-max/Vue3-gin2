import { createRouter, createWebHistory } from "vue-router";
import Login from "../Login.vue";
const router=createRouter({
    history:createWebHistory(),
    routes:[
        {
             // 預設進入登入頁
            path: '/',
            redirect: '/login'
        },
        {
            // 登入首頁
            path:"/login",
            component:Login,
        }
    ],
});
export default router;