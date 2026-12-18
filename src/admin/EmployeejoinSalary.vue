<template>
<el-card>
<el-form :model="SearchForm" ref="SearchFormRef" :rules="SearchRules">
<el-row :gutter="5">
  <!-- 姓名 -->
  <el-col :xs="24" :sm="12" :md="8" :lg="4">
    <el-form-item prop="Name" label="姓名:">
        <el-input-tag v-model="SearchForm.Name" placeholder="請輸入姓名"></el-input-tag>
    </el-form-item>
  </el-col>
  <!-- 部門 -->
  <el-col :xs="24" :sm="12" :md="8" :lg="4">
    <el-form-item prop="Department" label="部門:">
    <el-select v-model="SearchForm.Department" placeholder="請選擇部門:" multiple>
        <el-option value="管理部" label="管理部"></el-option>
        <el-option value="資訊部" label="資訊部"></el-option>
        <el-option value="行政人資部" label="行政人資部"></el-option>
        <el-option value="財務會計部" label="財務會計部"></el-option>
        <el-option value="行銷企劃部" label="行銷企劃部"></el-option>
        <el-option value="物流部" label="物流部"></el-option>
        <el-option value="業務部" label="業務部"></el-option>
    </el-select>
    </el-form-item>
  </el-col>
  <!-- 部門 -->
  <el-col :xs="24" :sm="12" :md="8" :lg="4">
    <el-form-item prop="EmployeeID" label="編號:">
        <el-input-tag v-model="SearchForm.EmployeeID" placeholder="請輸入員工編號"></el-input-tag>
    </el-form-item>
  </el-col>
  <!-- 最低薪資 -->
  <el-col :xs="24" :sm="12" :md="8" :lg="4">
    <el-form-item prop="MinSalary" label="薪資:" style="width:100%;">
        <el-input-number v-model="SearchForm.MinSalary" placeholder="請輸入最低薪資"></el-input-number>
    </el-form-item>
  </el-col>
  <!-- 最高薪資 -->
  <el-col :xs="24" :sm="12" :md="8" :lg="4">
    <el-form-item prop="MaxSalary" label="薪資:" style="width:100%;">
        <el-input-number v-model="SearchForm.MaxSalary" placeholder="請輸入最高薪資"></el-input-number>
    </el-form-item>
  </el-col>
   <!-- 領薪月份 -->
    <el-col :xs="24" :sm="12" :md="8" :lg="4">
        <el-form-item prop="SalaryMonth" >
          <el-date-picker v-model="SearchForm.SalaryMonth" placeholder="請選擇領薪月份" type="month" value-format="YYYY-MM-DD" format="YYYY-MM-DD"></el-date-picker>
        </el-form-item>
    </el-col>
</el-row>
<!-- 搜尋按鈕 -->
 <el-row :xs="24" :sm="12" :md="8" :lg="4">
   <el-col :span="24">
    <el-button @click="Search()" :loading="SearchButtonLoading" type="primary">搜尋</el-button>
    <el-button @click="Remake()" :loading="SearchButtonLoading" type="success">重製</el-button>
   </el-col>
 </el-row>
</el-form>    
</el-card>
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
<!-- 分頁組件 -->
<el-row justify="center" style="margin-top: 15px;">
  <el-col  :xs="24" :sm="12" :md="8" :lg="6" :xl="6">
    <el-pagination background layout="prev, pager, next" :total="1000" v-model:current-page="page" @current-change="SelectEmployeeJoinSalaryPagination" />
  </el-col>
</el-row>
<!-- 檢視視窗 -->
<el-dialog v-model="SelectDialog" width="600px" title="員工資訊">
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
import { ElMessage} from 'element-plus';
import axios from 'axios';
onMounted(()=>{
    GETEmployeeJoinEmployeeSalaryTop10();
});
const SearchButtonLoading=ref(false);
const SearchRules = {
  EmployeeID: [
    {
      required: true,
      type: "array",
      min: 1,
      message: "請至少輸入一個員工編號",
      trigger: "change",
    },
  ],
};
// 分頁頁碼
const page=ref(1);
// 搜尋表單
const SearchForm=reactive({Name:[],Department:[],EmployeeID:[],MinSalary:null,MaxSalary:null,SalaryMonth:""});
// 搜尋表單ref
const SearchFormRef=ref(null);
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
        if(AdminAuth(error)){
            return;
        }
        ElMessage.error(error.response.data.message);
    }
}
// 開啟檢視視窗
const SelectRow=(Row)=>{
    Object.assign(SelectEmployee,Row);
    SelectDialog.value=true;
}
// 搜尋
const Search=async()=>{
    try{
        SearchFormRef.value.validate();
    }catch{
        return;
    }
   try
   {
    SearchButtonLoading.value=true;
    TableLoading.value=true;
    const res=await axios.post("/EmployeeJoinEmployeeSalary/SearchEmployeeJoinSalary",SearchForm);
    if(res.data.message==="條件尋搜尋不到符合條件"){
        ElMessage.warning(res.data.message);
        EmployeeJoinSalaryTable.value=res.data.table;
    }else if(res.data.message==="條件查詢成功"){
        ElMessage.success(res.data.message);
        EmployeeJoinSalaryTable.value=res.data.table;
    }
    SearchButtonLoading.value=false;
    TableLoading.value=false;
   }catch(error){
    if(AdminAuth(error)){
        return;
    }
    ElMessage.error(error.response.data.message);
    SearchButtonLoading.value=false;
   }
}
// 重新整理搜尋表單跟Table
const Remake=()=>{
    SearchFormRef.value.resetFields();
    GETEmployeeJoinEmployeeSalaryTop10();
}
// 分頁查詢
const SelectEmployeeJoinSalaryPagination=async()=>{
    try
    {
        TableLoading.value=true;
        const res=await axios.get("/EmployeeJoinEmployeeSalary/Pagination",{params:{
            page:page.value,
        }});
        if(res.data.message==="分頁查詢成功,但這頁暫無資料"){
            EmployeeJoinSalaryTable.value=res.data.table;
        }else if(res.data.message==="分頁查詢成功"){
            EmployeeJoinSalaryTable.value=res.data.table;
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