<template>
<el-card></el-card>
<el-row style="margin-top: 10px;">
<!-- 存放員工表 -->
<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
<el-table border :data="EmployeeTable">
  <el-table-column label="索引" prop="ID"></el-table-column>
  <el-table-column label="姓名" prop="Name"></el-table-column>
  <el-table-column label="部門" prop="Department"></el-table-column>
  <el-table-column label="入職日期" prop="HireDate"></el-table-column>
  <el-table-column label="手機電話" prop="Phone"></el-table-column>
  <el-table-column label="電子信箱" prop="Email"></el-table-column>
  <el-table-column label="操作" >
    <el-button >修改</el-button>
    <el-button >刪除</el-button>
  </el-table-column>
</el-table>
</el-col>
</el-row>
</template>
<script setup>
import axios from 'axios';
import { ElMessage } from 'element-plus';
import { onMounted, ref } from 'vue';
onMounted(()=>{
    GETEmployeeTop5();
});
// 存放員工表的陣列
const EmployeeTable=ref([]);
// 獲取員工表前五筆
const GETEmployeeTop5=async()=>{
    try
    {
        const res=await axios.get("/EMSEmployee/GETEmployeeTop5");
        if(res.data.message==="查詢員工表前五筆成功"){
            EmployeeTable.value=res.data.table;
        }
    }catch(error){
        ElMessage.error("查詢員工表前五筆發生錯誤");
    }
}
</script>