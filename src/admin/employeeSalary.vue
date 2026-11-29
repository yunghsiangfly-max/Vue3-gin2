<template>
<el-card>
<el-button @click.prevent="AddDialog=true">新增</el-button>
</el-card>
<el-row style="margin-top: 15px;">
<el-col  :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
<el-table :data="SalaryTable" border v-loading="TableLoading">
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
<!-- 新增視窗 -->
<el-dialog v-model="AddDialog" width="500px" title="新增員工薪資">
<el-form :model="AddForm" ref="AddFormRef" :rules="AddSalaryRules">
<!-- 員工編號 -->
<el-form-item prop="EmployeeID" label="員工編號:">
  <el-input v-model="AddForm.EmployeeID" placeholder="請輸入員工編號"></el-input>
</el-form-item>
<!-- 員工編號 -->
<el-form-item prop="Salary" label="員工薪資:">
  <el-input-number v-model="AddForm.Salary" placeholder="請輸入員工薪資" style="width: 100%;"></el-input-number>
</el-form-item>
<!-- 領薪日期 -->
<el-form-item prop="SalaryMonth" label="發薪日期:">
  <el-date-picker
  v-model="AddForm.SalaryMonth"
  type="month"
  placeholder="請選擇領薪月份"
  format="YYYY 年 MM 月"
  value-format="YYYY-MM-DD"
  style="width: 100%;"
/>
</el-form-item>
</el-form>
<template #footer>
<el-button :loading="AddButtonLoading" @click="AddEmployeeSalary()" type="primary">新增</el-button>
<el-button @click.prevent="AddDialog=false" type="success">取消</el-button>
</template>
</el-dialog>
</template>
<script setup>
import axios from 'axios';
import { ElMessage } from 'element-plus';
import { onMounted, reactive, ref } from 'vue';
onMounted(()=>{
    GETEmployeeSalaryTop5();
});
// 新增表單
const AddForm=reactive({EmployeeID:"",Salary:0,SalaryMonth:""});
// 新增視窗
const AddDialog=ref(false);
// 新增按鈕加載
const AddButtonLoading=ref(false);
// 新增表單ref
const AddFormRef=ref(null);
// 新增規則
const AddSalaryRules = {
  EmployeeID: [
    {
      required: true,
      whitespace: true,
      message: '請輸入員工編號',
      trigger: 'blur'
    }
  ],
  Salary: [
    {
      required: true,
      type: 'number',
      message: '請輸入薪資',
      trigger: 'blur'
    },
    {
      type: 'integer',
      min: 1,
      message: '薪資必須大於 0，且為整數',
      trigger: 'blur'
    }
  ],
  SalaryMonth: [
    {
      required: true,
      message: '請選擇領薪月份',
      trigger: 'change'
    }
  ]
}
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
// 新增員工薪資
const AddEmployeeSalary=async()=>
{
    try
    {
        await AddFormRef.value.validate();
    }catch{
        return;
    }
    try
    {
        AddButtonLoading.value=true;
        const res=await axios.post("/EmployeeSalary/AddEmployeeSalary",AddForm);
        if(res.data.message==="新增員工薪資資料單筆成功")
        {   
            ElMessage.success(res.data.message);
            GETEmployeeSalaryTop5();
        }
        AddButtonLoading.value=false;
        AddDialog.value=false;
    }catch(error){
        ElMessage.error(error.response.data.message);
        AddButtonLoading.value=false;
        AddDialog.value=false;
    }
}
</script>