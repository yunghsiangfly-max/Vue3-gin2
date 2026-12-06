import { ElMessage } from "element-plus";
import router from "./router/router.js";

// 權限驗證錯誤處理
export function AdminAuth(error) {

    const message = error.response?.data?.message;

    if (message === "請先登入" ||
        message === "Session過期請重新登入") {

        ElMessage.error(message);
        router.replace("/login");
        return true;

    } else if (message === "你沒有管理員權限") {

        ElMessage.error(message);
        return true;
    }

    return false;
}