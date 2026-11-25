<template>
<el-card>

</el-card>
<el-row style="margin-top: 15px;">
<el-col  :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
<el-table :data="SalaryTable" border :v-loading="TableLoading">
  <el-table-column label="索引" prop="ID"></el-table-column>
  <el-table-column label="員工編號" prop="EmployeeID"></el-table-column>
  <el-table-column label="員工薪資" prop="Salary"></el-table-column>
  <el-table-column label="領薪資日期" prop="SalaryMonth"></el-table-column>
  <el-table-column label="操作" >
    <template #default="scope">
        <el-button type="success">修改</el-button>
    <el-button type="danger" @click="GoDelectDialog(scope.row.ID)">刪除</el-button>
    </template>
  </el-table-column>
</el-table>
</el-col>
</el-row>
<!-- 分頁 -->
<el-row justify="center" style="margin-top: 15px;">
  <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="6">
    <el-pagination background layout="prev, pager, next" :total="1000"  v-model:current-page="Page" @current-change="GETEmployeeSalaryPagination()"/>
  </el-col>
</el-row>
<!-- 刪除視窗 -->
<el-dialog v-model="DelectDialog" width="500px" title="刪除員工薪資">
    <p>是否要刪除該筆員工薪資?</p>
    <template #footer>
        <el-button type="danger" @click="DelectSalary()" :loading="DelectLoading">刪除</el-button>
        <el-button type="success" @click.prevent="DelectDialog=false" >取消</el-button>
    </template>
</el-dialog>
</template>
<script setup>
import axios from 'axios';
import { ElMessage } from 'element-plus';
import { onMounted, ref } from 'vue';
onMounted(()=>{
    GETEmployeeSalaryTop5();
});
// 刪除視窗
const DelectDialog=ref(false);
// 刪除加載
const DelectLoading=ref(false);
// 刪除ID
const DelectID=ref(0);
// 頁碼
const Page=ref(1);
// 存放員工薪資表
const SalaryTable=ref([]);
// 表加載
const TableLoading=ref(false);
const GETEmployeeSalaryTop5=async()=>{
    try{
        TableLoading.value=true;
        Page.value=1;
        const res=await axios.get("/EmployeeSalary/GETEmployeeSalaryTop5");
        if(res.data.message==="查詢員工薪資前五筆資料成功"){
            ElMessage.success(res.data.message);
            SalaryTable.value=res.data.table;
        }
        TableLoading.value=false;
        DelectDialog.value=false;
    }catch(error){
        ElMessage.error("獲取員工薪資表前五筆發生錯誤");
    }
}
// 分頁查詢
const GETEmployeeSalaryPagination=async()=>{
    try{
    TableLoading.value=true;
    const res= await axios.get(`/EmployeeSalary/GETEmployeeSalaryPagination?page=${Page.value}`);
    if(res.data.message==="該頁暫無資料"){
        SalaryTable.value=res.data.table;
    }else if(res.data.message==="分頁查詢員工薪資表成功"){
        SalaryTable.value=res.data.table;
    }
        TableLoading.value=false;
    }catch{
        ElMessage.error("分頁查詢員工薪資表發生錯誤");    
    }
}
// 開啟刪除視窗
const GoDelectDialog=(ID)=>{
    DelectID.value=ID;
    DelectDialog.value=true;
}
// 確認刪除
const DelectSalary=async()=>{
    try{
    DelectLoading.value=true;
    const res= await axios.post(`/EmployeeSalary/DelectEmployeeSalary?ID=${DelectID.value}`);
    if(res.data.message==="刪除索引出問題"){
        ElMessage.warning(res.data.message);
    }else if(res.data.message==="刪除員工薪資表成功"){
        ElMessage.warning(res.data.message);
        GETEmployeeSalaryTop5();
    }
    DelectLoading.value=false;
    }catch(error){
    ElMessage.error("刪除發生錯誤");
    DelectLoading.value=false;
    }
}
</script>