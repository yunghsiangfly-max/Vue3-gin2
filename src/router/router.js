import { createRouter, createWebHistory } from "vue-router";
import Login from "../Login.vue";
import Register from "../Register.vue";
import AdminHome from "../admin/adminHome.vue";
import Employee from "../admin/Employee.vue";
import EmployeeSalary from "../admin/employeeSalary.vue";
import EmployeejoinSalary from "../admin/EmployeejoinSalary.vue";
import EmployeeSatistic from "../admin/EmployeeSatistic.vue";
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
        },{
            // 管理員登入頁
            path:"/AdminHome",
            component:AdminHome,
            children:[
                {
                    // 員工資料表管理
                    path:"employee",
                    component:Employee
                },
                {
                    // 員工薪資表管理
                    path:"salary",
                    component:EmployeeSalary
                },{
                    path:"elployeejoinsalary",
                    component:EmployeejoinSalary,
                },{
                    // 員工圖表統計
                    path:"EmployeeSatistic",
                    component:EmployeeSatistic
                }
            ]
        }
    ],
});
export default router;