import { createRouter, createWebHistory } from "vue-router";
import Login from "../Login.vue";
import Register from "../Register.vue";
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
        },{
            // 註冊畫面
            path:"/register",
            component:Register
        }
    ],
});
export default router;