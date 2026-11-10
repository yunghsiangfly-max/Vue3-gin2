<template>
<el-card></el-card>
<el-row style="margin-top: 10px;">
<!-- 存放員工表 -->
<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
<el-table border :data="EmployeeTable" v-loading="tableLoading">
  <el-table-column label="索引" prop="ID"></el-table-column>
  <el-table-column label="姓名" prop="Name"></el-table-column>
  <el-table-column label="部門" prop="Department"></el-table-column>
  <el-table-column label="入職日期" prop="HireDate"></el-table-column>
  <el-table-column label="手機電話" prop="Phone"></el-table-column>
  <el-table-column label="電子信箱" prop="Email"></el-table-column>
  <el-table-column label="操作" >
    <template #default="scope">
        <el-button type="primary">修改</el-button>
        <el-button type="danger" @click="GoDelectDialog(scope.row.ID)">刪除</el-button>
    </template>
  </el-table-column>
  <el-table-column label="查看">
    <template #default="scope">
        <el-button @click="SelectUser(scope.row)" type="warning">查看</el-button>
    </template>
  </el-table-column>
</el-table>
</el-col>
</el-row>
<!-- 分頁查詢組件 -->
<el-row justify="center" style="margin-top: 10px;">
  <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="6">
    <el-pagination background layout="prev, pager, next" :total="1000" v-model:current-page="page" @current-change="GetEmployeePagination()"/>
  </el-col>
</el-row>
<!-- 刪除視窗 -->
<el-dialog title="刪除員工資料" width="400px" v-model="DelectDialog">
<h3>是否要刪除該筆員工資料?</h3>
<template #footer>
<el-button @click="DelectEmployee()" :loading="DelectLoading" type="danger">刪除</el-button>
<el-button @click.prevent="DelectDialog=false">取消</el-button>
</template>
</el-dialog>
<!-- 查看視窗 -->
<el-dialog title="員工資料" width="600px" v-model="SelectUserDialog">
<el-descriptions :column="3" border>
  <el-descriptions-item label="索引">{{UserObject.ID}}</el-descriptions-item>
  <el-descriptions-item label="姓名">{{UserObject.Name}}</el-descriptions-item>
  <el-descriptions-item label="公司部門">{{UserObject.Department}}</el-descriptions-item>
  <el-descriptions-item label="入職時間">{{UserObject.HireDate}}</el-descriptions-item>
  <el-descriptions-item label="電話">{{UserObject.Phone}}</el-descriptions-item>
  <el-descriptions-item label="電子信箱">{{UserObject.Email}}</el-descriptions-item>
</el-descriptions>
<template #footer>
<el-button @click="SelectUserDialog=false" type="success">關閉</el-button>
</template>
</el-dialog>
</template>
<script setup>
import axios from 'axios';
import { ElMessage } from 'element-plus';
import { onMounted, reactive, ref } from 'vue';
onMounted(()=>{
    GETEmployeeTop5();
});
// 查看視窗
const SelectUserDialog=ref(false);
// 查看員工當前資料物件
const UserObject=reactive({});
// 要刪除的ID
const DelectID=ref(0);
// 刪除視窗
const DelectDialog=ref(false);
// 刪除加載
const DelectLoading=ref(false);
// 表加載
const tableLoading=ref(false);
// 分頁頁碼
const page=ref(1);
// 存放員工表的陣列
const EmployeeTable=ref([]);
// 獲取員工表前五筆
const GETEmployeeTop5=async()=>{
    try
    {
        tableLoading.value=true;
        const res=await axios.get("/EMSEmployee/GETEmployeeTop5");
        if(res.data.message==="查詢員工表前五筆成功")
        {
            EmployeeTable.value=res.data.table;
        }
        tableLoading.value=false;
    }catch(error){
        tableLoading.value=true;
        ElMessage.error("查詢員工表前五筆發生錯誤");
    }
}
// 分頁查詢
const GetEmployeePagination=async()=>{
    try
    {
        tableLoading.value=true;
        const res=await axios.get(`/EMSEmployee/GetEmployeePagination?page=${page.value}`);
        if(res.data.message==="分頁查詢成功")
        {
            EmployeeTable.value=res.data.table;
        }else if(res.data.message==="分頁暫無資料")
        {
            EmployeeTable.value=res.data.table;
        }
        tableLoading.value=false;
    }catch(error)
    {
        tableLoading.value=true;
        ElMessage.error("分頁查詢發生錯誤");
    }
}
// 開啟刪除視窗
const GoDelectDialog=(ID)=>{
    DelectID.value=ID;
    DelectDialog.value=true;
}
// 刪除員工資料
const DelectEmployee=async()=>{
    try
    {
        DelectLoading.value=true;
        const res=await axios.post(`/EMSEmployee/DelectEMSEmployee?ID=${DelectID.value}`);
        if(res.data.message==="刪除ID有錯或小於0"){
            ElMessage.error(res.data.message);
        }else if(res.data.message==="刪除成功"){
            ElMessage.success(res.data.message);
            GETEmployeeTop5();
        }
        DelectLoading.value=false;
        DelectDialog.value=false;
    }catch(error){
        ElMessage.error("刪除失敗");
    }
}
// 查看當前員工資料
const SelectUser=(Row)=>{
    Object.assign(UserObject,Row);
    SelectUserDialog.value=true;
}
</script>