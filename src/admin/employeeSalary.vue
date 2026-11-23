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
</el-table>
</el-col>
</el-row>
</template>
<script setup>
import axios from 'axios';
import { ElMessage } from 'element-plus';
import { onMounted, ref } from 'vue';
onMounted(()=>{
    GETEmployeeSalaryTop5();
});
// 存放員工薪資表
const SalaryTable=ref([]);
const TableLoading=ref(false);
const GETEmployeeSalaryTop5=async()=>{
    try{
        TableLoading.value=true;
        const res=await axios.get("/EmployeeSalary/GETEmployeeSalaryTop5");
        if(res.data.message==="查詢員工薪資前五筆資料成功"){
            ElMessage.success(res.data.message);
            SalaryTable.value=res.data.table;
        }
        TableLoading.value=false;
    }catch(error){
        ElMessage.error("獲取員工薪資表前五筆發生錯誤");
    }
}
</script>