import { ElMessage } from "element-plus"
import { useRouter } from "vue-router";
const router=useRouter();
// 權限驗證
export function AdminAuth(Error) {
    if (Error.response?.data?.message === "請先登入") {
        ElMessage.error(Error.response.data.message);
        router.replace("/login");
        return true;
    } else if (Error.response?.data?.message === "Session過期請重新登入") {
        ElMessage.error(Error.response.data.message);
        router.replace("/login");
        return true;
    } else if (Error.response?.data?.message === "你沒有管理員權限") {
        ElMessage.error(Error.response.data.message);
        router.replace("/login");
        return true;
    }
}