<template>
<el-card></el-card>
<el-row style="margin-top: 10px;">
<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
<el-table :data="EmployeeJoinSalaryTable" v-loading="TableLoading" border>
  <el-table-column label="索引" prop="ID"></el-table-column>
   <el-table-column label="姓名" prop="Name"></el-table-column>
  <el-table-column label="部門" prop="Department"></el-table-column>
  <el-table-column label="入職日期" prop="HireDate"></el-table-column>
  <el-table-column label="手機電話" prop="Phone"></el-table-column>
  <el-table-column label="電子信箱" prop="Email"></el-table-column>
  <el-table-column label="員工編號" prop="EmployeeID"></el-table-column>
   <el-table-column label="員工薪資" prop="Salary"></el-table-column>
  <el-table-column label="領薪資日期" prop="SalaryMonth"></el-table-column>
</el-table>
</el-col>
</el-row>
</template>
<script setup>
import { onMounted, ref } from 'vue';
import { AdminAuth } from '../AdminAuth';
import { ElMessage } from 'element-plus';
import axios from 'axios';
onMounted(()=>{
    GETEmployeeJoinEmployeeSalaryTop5();
});
// 存放員工管理表左連接薪資表ref響應陣列
const EmployeeJoinSalaryTable=ref([]);
// Table加載
const TableLoading=ref(false);
const GETEmployeeJoinEmployeeSalaryTop5=async()=>{
    try
    {
        TableLoading.value=true;
        const res=await axios.get("/EmployeeJoinEmployeeSalary/LEFTJoinTop10");
        if(res.data.message==="員工表左連接查詢薪資表成功"){
            EmployeeJoinSalaryTable.value=res.data.table;
        }
        TableLoading.value=false;
    }catch(error){
        if(AdminAuth()){
            return;
        }
        ElMessage.error(error.response.data.message);
    }
}
</script>