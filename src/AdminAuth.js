import { ElMessage } from "element-plus";
import router from "./router";

// 權限驗證
export function AdminAuth(error) {

    const message = error.response?.data?.message;

    if (message === "請先登入" ||
        message === "Session過期請重新登入") {

        ElMessage.error(message);
        router.replace("/login");ㄅ
        return true;

    } else if (message === "你沒有管理員權限") {

        ElMessage.error(message);
        return true;
    }

    return false;
}