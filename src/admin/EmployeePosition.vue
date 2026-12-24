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
   <el-table-column label="操作" width="400">
    <template #default="scope">
        <el-button @click="GoSearchRowDialog(scope.row)" type="success"> <el-icon><Search /></el-icon>查看</el-button>
    </template>
   </el-table-column>
</el-table>
</el-col>
</el-row>
<!-- 分頁組件 -->
<el-row :gutter="5" justify="center" style="margin-top: 10px;">
 <el-pagination background layout="prev, pager, next" :total="1000" v-model:current-page="page" @current-change="GetEmployeePositionPagination()"/>
</el-row>
<!-- 檢視視窗 -->
<el-dialog title="檢視員工職位表" width="500px" v-model="SearchDialog" >
<el-descriptions border :column="3">
  <el-descriptions-item label="索引">{{SearchForm.ID}}</el-descriptions-item>
  <el-descriptions-item label="員工編號">{{SearchForm.EmployeeID}}</el-descriptions-item>
  <el-descriptions-item label="職位表">{{SearchForm.Position}}</el-descriptions-item>
</el-descriptions>
<template #footer>
<el-button @click.prevent="SearchDialog=false" type="primary">關閉</el-button>
</template>
</el-dialog>
</template>
<script setup>
import { ElMessage } from 'element-plus';
import { ref,onMounted, reactive } from 'vue';
import { AdminAuth } from '../AdminAuth';
import axios from 'axios';
onMounted(() => {
    GetEmployeePositionTop5();
})
// 檢視表單
const SearchForm=reactive({});
// 檢視彈窗
const SearchDialog=ref(false);
// 分頁頁碼
const page=ref(1);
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
// 分頁查詢
const GetEmployeePositionPagination=async()=>{
    try
    {
        TableLoading.value=true;
        const res=await axios.get(`/EmployeePosition/GetEmployeePositionPagination?page=${page.value}`);
        if(res.data.message==="該頁暫無資料"){
            PositionTable.value=res.data.table;
        }else if(res.data.message==="獲取員工職位分頁查詢成功"){
            PositionTable.value=res.data.table;
        }
        TableLoading.value=false;
    }catch(error){
        if(AdminAuth()){
            return;
        }
        ElMessage.error(error.response.data.message);
    }
}
// 開啟檢視視窗
const GoSearchRowDialog=(Row)=>{
    Object.assign(SearchForm,Row);
    console.log(SearchForm);
    SearchDialog.value=true;
}
</script>