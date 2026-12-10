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
  <el-table-column label="檢視">
    <template #default="scope">
        <el-button @click="SelectRow(scope.row)" type="success"><el-icon><Pointer /></el-icon>查看該列</el-button>
    </template>
  </el-table-column>
</el-table>
<!-- 檢視視窗 -->
<el-dialog v-model="SelectDialog" width="500px">
<el-descriptions border :column="3">
  <el-descriptions-item label="索引">{{SelectEmployee.ID}}</el-descriptions-item>
  <el-descriptions-item label="姓名">{{SelectEmployee.Name}}</el-descriptions-item>
  <el-descriptions-item label="部門">{{SelectEmployee.Department}}</el-descriptions-item>
  <el-descriptions-item label="入職日期">{{SelectEmployee.HireDate}}</el-descriptions-item>
  <el-descriptions-item label="手機電話">{{SelectEmployee.Phone}}</el-descriptions-item>
  <el-descriptions-item label="電子信箱">{{SelectEmployee.Email}}</el-descriptions-item>
  <el-descriptions-item label="員工編號">{{SelectEmployee.EmployeeID}}</el-descriptions-item>
  <el-descriptions-item label="員工薪資">{{SelectEmployee.Salary}}</el-descriptions-item>
  <el-descriptions-item label="領薪資日期">{{SelectEmployee.SalaryMonth}}</el-descriptions-item>
</el-descriptions>
<template #footer>
<el-button @click.prevent="SelectDialog=false" type="primary">關閉</el-button>
</template>
</el-dialog>
</el-col>
</el-row>
</template>
<script setup>
import { onMounted, reactive, ref } from 'vue';
import { AdminAuth } from '../AdminAuth';
import { ElMessage } from 'element-plus';
import axios from 'axios';
onMounted(()=>{
    GETEmployeeJoinEmployeeSalaryTop10();
});
// 檢視員工資料視窗開啟
const SelectDialog=ref(false);
// 存放檢視該筆員工資料的物件
const SelectEmployee=reactive({});
// 存放員工管理表左連接薪資表ref響應陣列
const EmployeeJoinSalaryTable=ref([]);
// Table加載
const TableLoading=ref(false);
// 獲取員工表左連接薪資表查詢前十筆
const GETEmployeeJoinEmployeeSalaryTop10=async()=>{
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
const SelectRow=(Row)=>{
    Object.assign(SelectEmployee,Row);
    SelectDialog.value=true;
}
</script>