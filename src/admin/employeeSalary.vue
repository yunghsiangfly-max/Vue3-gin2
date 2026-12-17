<template>
<el-row :gutter="10" style="margin-bottom: 10px;">
  <!-- 員工最高薪資 -->
  <el-col :xs="24" :sm="12" :md="6" class="salary-col">
    <el-card style="text-align: center; border-radius: 10px;">
      <el-statistic
        title="員工最高薪資"
        :value="SalaryStatistic.Max"
        :value-style="{ fontSize: '28px', fontWeight: 'bold' }"
      />
    </el-card>
  </el-col>

  <!-- 員工最低薪資 -->
  <el-col :xs="24" :sm="12" :md="6" class="salary-col">
    <el-card style="text-align: center; border-radius: 10px;">
      <el-statistic
        title="員工最低薪資"
        :value="SalaryStatistic.Min"
        :value-style="{ fontSize: '28px', fontWeight: 'bold' }"
      />
    </el-card>
  </el-col>

  <!-- 員工平均薪資 -->
  <el-col :xs="24" :sm="12" :md="6" class="salary-col">
    <el-card style="text-align: center; border-radius: 10px;">
      <el-statistic
        title="員工平均薪資"
        :value="SalaryStatistic.Avg"
        :value-style="{ fontSize: '28px', fontWeight: 'bold' }"
      />
    </el-card>
  </el-col>

  <!-- 員工薪資總和 -->
  <el-col :xs="24" :sm="12" :md="6" class="salary-col">
    <el-card style="text-align: center; border-radius: 10px;">
      <el-statistic
        title="員工薪資總和"
        :value="SalaryStatistic.Sum"
        :value-style="{ fontSize: '28px', fontWeight: 'bold' }"
      />
    </el-card>
  </el-col>
</el-row>
<el-card class="search-card">
  <el-form
    :model="SearchForm"
    ref="SearchFormRef"
    :rules="SearchRules"
    label-position="top"
  >
    <el-row :gutter="16" align="bottom">
      <!-- 員工編號 -->
      <el-col :xs="24" :sm="12" :md="8" :lg="6">
        <el-form-item prop="EmployeeID" label="員工編號">
          <el-input-tag
            v-model="SearchForm.EmployeeID"
            placeholder="請輸入員工編號，按 Enter 新增"
            clearable
            class="full-width"
          />
        </el-form-item>
      </el-col>

      <!-- 最低薪資 -->
      <el-col :xs="24" :sm="12" :md="8" :lg="4">
        <el-form-item prop="MinSalary" label="最低薪資">
          <el-input-number
            v-model="SearchForm.MinSalary"
            placeholder="最低薪資"
            :min="0"
            controls-position="right"
            class="full-width"
          />
        </el-form-item>
      </el-col>

      <!-- 最高薪資 -->
      <el-col :xs="24" :sm="12" :md="8" :lg="4">
        <el-form-item prop="MaxSalary" label="最高薪資">
          <el-input-number
            v-model="SearchForm.MaxSalary"
            placeholder="最高薪資"
            :min="0"
            controls-position="right"
            class="full-width"
          />
        </el-form-item>
      </el-col>

      <!-- 領薪月份區間 -->
      <el-col :xs="24" :sm="12" :md="12" :lg="6">
        <el-form-item prop="SalaryMonth" label="領薪月份">
          <el-date-picker
            v-model="SearchForm.SalaryMonth"
            type="monthrange"
            range-separator="到"
            start-placeholder="開始月份"
            end-placeholder="結束月份"
            value-format="YYYY-MM-DD"
            format="YYYY 年 MM 月"
            class="full-width"
          />
        </el-form-item>
      </el-col>

      <!-- 操作按鈕 -->
      <el-col :xs="24" :sm="24" :md="12" :lg="4">
        <el-form-item class="search-actions">
          <el-button
            type="primary"
            @click="SearchEmployeeSalary()"
            :loading="SearchButtonLoading"
          >搜尋</el-button>
          <el-button @click.prevent="AddDialog = true" type="success">新增</el-button>
          <el-button @click.prevent="ResetSearchForm">重設</el-button>
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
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
    <el-button type="success" @click="GoUpdateDialog(scope.row)">修改</el-button>
    <el-button type="danger" @click="GoDelectDialog(scope.row.ID)">刪除</el-button>
    <el-button type="info" @click="GoSelectDialog(scope.row)">檢視</el-button>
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
<!-- 修改表單 -->
<el-dialog v-model="UpdateDialog" title="修改員工薪資" width="450px">
<el-form :model="UpdateForm" :rules="UpdateSalaryRules" ref="UpdateFormRef" label-position="Right">
  <el-form-item label="自增索引:">
  <el-input v-model="UpdateForm.ID" placeholder="編號自增" disabled></el-input>
</el-form-item>
<el-form-item label="員工編號:" prop="EmployeeID">
  <el-input v-model="UpdateForm.EmployeeID" placeholder="請輸入員工編號" ></el-input>
</el-form-item>
<el-form-item label="員工薪資:" prop="Salary">
  <el-input-number v-model="UpdateForm.Salary" placeholder="請輸入員工薪資" style="width: 100%;"></el-input-number>
</el-form-item>
<el-form-item prop="SalaryMonth" label="領薪月份">
<el-date-picker v-model="UpdateForm.SalaryMonth" placeholder="請選擇領薪月份" type="month" style="width: 100%;" format="YYYY-MM-DD" value-format="YYYY-MM-DD"></el-date-picker>
</el-form-item>
</el-form>
<template #footer>
<el-button @click="UpdateEmployeeSalary()" :loading="UpdateButtonLoading">修改</el-button>
<el-button type="success" @click.prevent="UpdateDialog=false">取消</el-button>
</template>
</el-dialog>
<!-- 檢視視窗 -->
<el-dialog v-model="SelectDialog" width="500px" title="檢視用戶薪資">
<el-descriptions :column="2" border>
  <el-descriptions-item label="索引">{{SelectRow.ID}}</el-descriptions-item>
  <el-descriptions-item label="員工編號">{{SelectRow.EmployeeID }}</el-descriptions-item>
  <el-descriptions-item label="領薪月份">{{SelectRow.SalaryMonth}}</el-descriptions-item>
  <el-descriptions-item label="薪資">{{SelectRow.Salary}}</el-descriptions-item>
</el-descriptions>
<template #footer>
<el-button @click.prevent="SelectDialog=false">關閉</el-button>
</template>
</el-dialog>
</template>
<script setup>
import axios from 'axios';
import { ElMessage } from 'element-plus';
import { onMounted, reactive, ref } from 'vue';
import { AdminAuth } from '../AdminAuth';
onMounted(()=>{
    GETEmployeeSalaryTop5();
});
const SearchRules = {
  EmployeeID: [
    {
      required: true,
      type: "array",
      min: 1,
      message: "請至少輸入一個員工編號",
      trigger: "change"
    }
  ]
}
// 員工薪資統計物件
const SalaryStatistic=reactive({});
// 搜尋按鈕加載
const SearchButtonLoading=ref(false );
// 搜尋表單ref
const SearchFormRef=ref(null);
// 條件搜尋表單
const SearchForm=reactive({EmployeeID:[],MinSalary:0,MaxSalary:0,SalaryMonth:[]});
// 檢視視窗開啟
const SelectDialog=ref(false);
// 檢視視窗用戶薪資資料
const SelectRow=reactive({});
// 修改表單開啟
const UpdateDialog=ref(false);
// 修改表單ref
const UpdateFormRef=ref(null);
// 修改規則
const UpdateSalaryRules = {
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
// 修改按鈕加載
const UpdateButtonLoading=ref(false);
// 修改表單
const UpdateForm=reactive({ID:0,EmployeeID:"",Salary:0,SalaryMonth:""});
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
// 獲取薪資表前五筆
const GETEmployeeSalaryTop5=async()=>{
    try{
        GetSalaryStatistics();
        TableLoading.value=true;
        Page.value=1;
        const res=await axios.get("/EmployeeSalary/GETEmployeeSalaryTop5");
        if(res.data.message==="查詢員工薪資前五筆資料成功"){
            SalaryTable.value=res.data.table;
        }
        TableLoading.value=false;
        DelectDialog.value=false;
    }catch(error){
      if (AdminAuth(error)) 
      {
            return;
      }  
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
    }catch(error){
      if(AdminAuth(error)) 
      {
            return;
      }  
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
    if (AdminAuth(error)) 
    {
            return;
    }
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
        AddFormRef.value.resetFields();
        AddButtonLoading.value=false;
        AddDialog.value=false;
    }catch(error){
        if (AdminAuth(error)) 
        {
            return;
        }
        ElMessage.error(error.response.data.message);
        AddButtonLoading.value=false;
        AddDialog.value=false;
    }
}
// 開啟修改表單
const GoUpdateDialog=(Row)=>{
    Object.assign(UpdateForm,Row);
    UpdateDialog.value=true;
    console.log(UpdateForm);
}
// 修改員工薪資資料
const UpdateEmployeeSalary=async()=>{
    try
    {
        UpdateFormRef.value.validate();
    }catch{
        return;
    }
    try
    {
        UpdateButtonLoading.value=true;
        const res=await axios.post("/EmployeeSalary/UpdateEmployeeSalary",UpdateForm);
        if(res.data.message==="修改員工薪資成功"){
            GETEmployeeSalaryTop5();
            ElMessage.success(res.data.message);
        }
        UpdateButtonLoading.value=false;
        UpdateDialog.value=false;
        UpdateFormRef.value.resetFields();
    }catch(error){
      if (AdminAuth(error)) 
      {
            return;
      }  
      ElMessage.error(error.response.data.message);
      UpdateButtonLoading.value=false;
      UpdateDialog.value=false;
    }
}
// 前往檢視視窗
const GoSelectDialog=(Row)=>{
  Object.assign(SelectRow,Row);
  SelectDialog.value=true;
}
// 重設搜尋條件
const ResetSearchForm = () => {
  SearchForm.EmployeeID = [];
  SearchForm.MinSalary = 0;
  SearchForm.MaxSalary = 0;
  SearchForm.SalaryMonth = [];
  SearchFormRef.value?.clearValidate();
};

// 條件搜尋
const SearchEmployeeSalary=async()=>{
  try{
    await SearchFormRef.value.validate();
  }catch{
    return;
  }
  try{
    SearchButtonLoading.value=true;
    TableLoading.value=true;
    const res=await axios.post("/EmployeeSalary/SearchEmployeeSalary",SearchForm);
    if(res.data.message==="暫無查詢符合條件的"){
      ElMessage("暫無查詢符合條件的");
      SalaryTable.value=res.data.table;
    }else if(res.data.message==="條件查詢成功"){
      ElMessage.success("條件查詢成功");
      SalaryTable.value=res.data.table;
    }
    SearchButtonLoading.value=false;
    TableLoading.value=false;
  }catch(error){
    if (AdminAuth(error)) 
    {
      return;
    } 
    ElMessage.error(error.response.data.message);
  }
}
const GetSalaryStatistics=async()=>{
  try
  {
    const res=await axios.get("/EmployeeSalary/GetSalaryStatistics");
    if(res.data.message==="薪資統計成功"){
      Object.assign(SalaryStatistic,res.data.Salary);
      console.log(SalaryStatistic);
    }
  }catch(error)
  {
    if(AdminAuth(error))
    {
      return;
    };
    ElMessage.error(error.response.data.message);
  }}
</script>

<style scoped>
.full-width {
  width: 100%;
}

.search-actions :deep(.el-form-item__content) {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.search-actions :deep(.el-button + .el-button) {
  margin-left: 0;
}

@media (max-width: 767px) {
  .search-card :deep(.el-card__body) {
    padding: 14px;
  }
}
.salary-col {
  margin-bottom: 10px;
}
</style>