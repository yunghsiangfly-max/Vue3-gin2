<template>
<!-- 之後存放搜尋表單 -->
<el-card>

</el-card>
<el-row style="margin-top: 10px;">
<el-col  :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
<el-table :data="PositionTable" border v-loading="TableLoading">
  <el-table-column label="索引" prop="ID"></el-table-column>
  <el-table-column label="員工部門" prop="EmployeeID"></el-table-column>
  <el-table-column label="職位" prop="Position"></el-table-column>

</el-table>
</el-col>
</el-row>
</template>
<script setup>
import { ElMessage } from 'element-plus';
import { ref,onMounted } from 'vue';
import { AdminAuth } from '../AdminAuth';
import axios from 'axios';
onMounted(() => {
    GetEmployeePositionTop5();
})
// 表加載
const TableLoading=ref(false);
// 存放職位表資料
const PositionTable=ref([]);
// 獲取職位表前五筆
const GetEmployeePositionTop5=async()=>{
    try{
        TableLoading.value=true;
        const res=await axios.get("/EmployeePosition/GetEmployeePositionTop5");
        if(res.data.message==="獲取員工職位表前五筆成功"){
            PositionTable.value=res.data.table;
        }
        TableLoading.value=false;
    }catch(error){
        if(AdminAuth(error)){
            return;
        }
        ElMessage.error(error.response.data.message);
    }
}
</script>