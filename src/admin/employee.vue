<template>
<el-card>
<!-- 搜尋表單 -->
<el-form :model="SearchForm" ref="SearchFormRef" :rules="SearchRules">
<el-row :gutter="5">
<!-- 姓名 -->
<el-col :span="4">
<el-form-item prop="Name">
   <el-input v-model="SearchForm.Name" placeholder="請輸入姓名"></el-input>
</el-form-item>
</el-col>
<!-- 部門 -->
<el-col :span="4">
<el-form-item prop="Department" >
<el-select v-model="SearchForm.Department" placeholder="請選擇部門:">
  <el-option value="管理部" label="管理部"></el-option>
  <el-option value="資訊部門" label="資訊部門"></el-option>
  <el-option value="行政人資部" label="行政人資部"></el-option>
  <el-option value="財務會計部" label="財務會計部"></el-option>
  <el-option value="行銷企劃部" label="行銷企劃部"></el-option>
  <el-option value="物流部" label="物流部"></el-option>
  <el-option value="業務部" label="業務部"></el-option>
</el-select>
</el-form-item>
</el-col>
<!-- 入職時間 -->
<el-col :span="4">
<el-form-item prop="HireDate">
<el-date-picker v-model="SearchForm.HireDate" placeholder="請選擇入職時間" type="date"></el-date-picker>
</el-form-item>    
</el-col>
<!-- 電話號碼 -->
<el-col :span="4">
<el-form-item prop="Phone">
   <el-input v-model="SearchForm.Phone" placeholder="請輸入電話號碼"></el-input>
</el-form-item>
</el-col>
<el-col :span="8">
<el-button @click="SearchEmployee()" :loading="SearchLoading"  type="info">搜尋</el-button>
<el-button @click="Remake()" type="success">重製</el-button>
<el-button type="primary"  @click.prevent="AddDialog=true">新增</el-button>
</el-col>
</el-row>
 </el-form>
</el-card>
<el-row style="margin-top: 10px;">
<!-- 存放員工表 -->
<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
<el-table border :data="EmployeeTable" v-loading="tableLoading">
  <el-table-column label="索引" prop="ID"></el-table-column>
  <el-table-column label="姓名" prop="Name"></el-table-column>
  <el-table-column label="部門" prop="Department"></el-table-column>
  <el-table-column label="入職日期" prop="HireDate"></el-table-column>
  <el-table-column label="手機電話" prop="Phone"></el-table-column>
  <el-table-column label="電子信箱" prop="Email"></el-table-column>
  <el-table-column label="員工編號" prop="EmployeeID"></el-table-column>
  <el-table-column label="操作" >
    <template #default="scope">
        <el-button type="primary" @click="GoUpdateDialog(scope.row)">修改</el-button>
        <el-button type="danger" @click="GoDelectDialog(scope.row.ID)">刪除</el-button>
    </template>
  </el-table-column>
  <el-table-column label="查看">
    <template #default="scope">
        <el-button @click="SelectUser(scope.row)" type="warning">查看</el-button>
    </template>
  </el-table-column>
</el-table>
</el-col>
</el-row>
<!-- 分頁查詢組件 -->
<el-row justify="center" style="margin-top: 10px;">
  <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="6">
    <el-pagination background layout="prev, pager, next" :total="1000" v-model:current-page="page" @current-change="GetEmployeePagination()"/>
  </el-col>
</el-row>
<!-- 刪除視窗 -->
<el-dialog title="刪除員工資料" width="400px" v-model="DelectDialog">
<h3>是否要刪除該筆員工資料?</h3>
<template #footer>
<el-button @click="DelectEmployee()" :loading="DelectLoading" type="danger">刪除</el-button>
<el-button @click.prevent="DelectDialog=false">取消</el-button>
</template>
</el-dialog>
<!-- 查看視窗 -->
<el-dialog title="員工資料" width="600px" v-model="SelectUserDialog">
<el-descriptions :column="3" border>
  <el-descriptions-item label="索引">{{UserObject.ID}}</el-descriptions-item>
  <el-descriptions-item label="姓名">{{UserObject.Name}}</el-descriptions-item>
  <el-descriptions-item label="公司部門">{{UserObject.Department}}</el-descriptions-item>
  <el-descriptions-item label="入職時間">{{UserObject.HireDate}}</el-descriptions-item>
  <el-descriptions-item label="電話">{{UserObject.Phone}}</el-descriptions-item>
  <el-descriptions-item label="電子信箱">{{UserObject.Email}}</el-descriptions-item>
</el-descriptions>
<template #footer>
<el-button @click="SelectUserDialog=false" type="success">關閉</el-button>
</template>
</el-dialog>
<!-- 新增視窗 -->
<el-dialog title="新增員工資料" width="500px" v-model="AddDialog">
<el-form :model="AddForm" ref="AddFormRef" :rules="AddRules">
<!-- 姓名 -->
<el-form-item prop="Name" label="姓名:">
  <el-input v-model="AddForm.Name" placeholder="請輸入姓名:"></el-input>
</el-form-item>
<el-form-item prop="Department" label="部門:">
<el-select v-model="AddForm.Department" placeholder="請選擇部門:">
  <el-option value="管理部" label="管理部"></el-option>
  <el-option value="資訊部門" label="資訊部門"></el-option>
  <el-option value="行政人資部" label="行政人資部"></el-option>
  <el-option value="財務會計部" label="財務會計部"></el-option>
  <el-option value="行銷企劃部" label="行銷企劃部"></el-option>
  <el-option value="物流部" label="物流部"></el-option>
  <el-option value="業務部" label="業務部"></el-option>
</el-select>
</el-form-item>
<el-form-item prop="HireDate" label="入職時間">
<el-date-picker v-model="AddForm.HireDate" placeholder="請選擇入職時間" type="date" style="width: 100%;"></el-date-picker>
</el-form-item>
<el-form-item prop="Phone" label="電話:">
  <el-input v-model="AddForm.Phone" placeholder="請輸入電話號碼:"></el-input>
</el-form-item>
<el-form-item prop="Email" label="信箱:">
  <el-input v-model="AddForm.Email" placeholder="請輸入電子信箱:"></el-input>
</el-form-item>
<el-form-item prop="EmployeeID" label="員工編號">
  <el-input v-model="AddForm.EmployeeID" placeholder="請輸入員工編號"></el-input>
</el-form-item>
<el-form-item >
  <el-button type="primary" @click="AddEmployee()" :loading="AddButtonLoading">新增</el-button>
<el-button @click.prevent="AddDialog=false" type="success">取消</el-button>
</el-form-item>
</el-form>
</el-dialog>
<!-- 修改表單彈窗 -->
<el-dialog v-model="UpdateDialog" width="600px">
<el-form :model="UpdateForm" :rules="UpdateRules" ref="UpdateFormRef">
<el-form-item prop="Name" label="姓名">
  <el-input v-model="UpdateForm.Name" placeholder="請輸入姓名"></el-input>
</el-form-item>
<el-form-item prop="Department" label="部門">
<el-select v-model="UpdateForm.Department" placeholder="請選擇部門:">
  <el-option value="管理部" label="管理部"></el-option>
  <el-option value="資訊部門" label="資訊部門"></el-option>
  <el-option value="行政人資部" label="行政人資部"></el-option>
  <el-option value="財務會計部" label="財務會計部"></el-option>
  <el-option value="行銷企劃部" label="行銷企劃部"></el-option>
  <el-option value="物流部" label="物流部"></el-option>
  <el-option value="業務部" label="業務部"></el-option>
</el-select>
</el-form-item>
<el-form-item prop="HireDate" label="入職時間">
<el-date-picker v-model="UpdateForm.HireDate" placeholder="請選擇入職時間" type="date" style="width: 100%;"></el-date-picker>
</el-form-item>
<el-form-item prop="Phone" label="電話:">
  <el-input v-model="UpdateForm.Phone" placeholder="請輸入電話號碼:"></el-input>
</el-form-item>
<el-form-item prop="Email" label="信箱:">
  <el-input v-model="UpdateForm.Email" placeholder="請輸入電子信箱:"></el-input>
</el-form-item>
<el-form-item prop="EmployeeID" label="員工編號">
  <el-input v-model="UpdateForm.EmployeeID" placeholder="請輸入員工編號"></el-input>
</el-form-item>
<el-form-item >
  <el-button type="primary"  @click="UpdateEmployee()" :loading="UpdateLoading">修改</el-button>
<el-button @click.prevent="UpdateDialog=false" type="success">取消</el-button>
</el-form-item>
</el-form>
</el-dialog>
</template>
<script setup>
import axios from 'axios';
import { ElMessage } from 'element-plus';
import { onMounted, reactive, ref } from 'vue';
import { AdminAuth } from '../AdminAuth';
onMounted(()=>{
    GETEmployeeTop5();
});
// 修改加載
const UpdateLoading=ref(false);
// 修改表單ref
const UpdateFormRef=ref(null);
// 修改表單
const UpdateForm=reactive({Name:"",Department:"",HireDate:"",Phone:"",Email:"",EmployeeID:""});
// 修改表單規則
const UpdateRules={
    Name:[
        { required:true,message:"姓名必須輸入", trigger:"blur"}
    ],
    Department:[
        { required: true, message: '請選擇部門', trigger: 'blur' }
    ],
    HireDate:[
        { required: true, message: '請選擇入職日期', trigger: 'blur' }
    ],
    Phone:[
        { required: true, message: '請輸入手機電話', trigger: 'blur' }
    ],
    Email:[
        { required: true, message: '請輸入Email', trigger: 'blur' },
        {pattern: /^[A-Za-z0-9._%+-]+@gmail\.com$/,message: '電子郵件必須使用 @gmail.com',trigger: 'blur'}
    ],
    EmployeeID:[
        { required: true, message: '員工編號不能為空', trigger: 'blur' }
    ]
}
// 修改彈窗
const UpdateDialog=ref(false);
// 新增表單規則
const AddRules={
    Name:[
        { required: true, message: '請輸入姓名', trigger: 'blur' }
    ],
    Department:[
        { required: true, message: '請選擇部門', trigger: 'blur' }
    ],
    HireDate:[
        { required: true, message: '請選擇入職日期', trigger: 'blur' }
    ],
    Phone:[
        { required: true, message: '請輸入手機電話', trigger: 'blur' }
    ],
    Email:[
        { required: true, message: '請輸入Email', trigger: 'blur' },
        {pattern: /^[A-Za-z0-9._%+-]+@gmail\.com$/,message: '電子郵件必須使用 @gmail.com',trigger: 'blur'}
    ],
    EmployeeID:[
        { required: true, message: '員工編號不能為空', trigger: 'blur' }
    ]
};
// 搜尋表單規則
const SearchRules={
    Name:[
        { required: true, message: '姓名必須輸入', trigger: 'blur' }
    ],
};
// 搜尋加載
const SearchLoading=ref(false);
// 條件查詢表單ref
const SearchFormRef=ref(null);
// 條件查詢表單
const SearchForm=reactive({Name:"",Department:"",HireDate:"",Phone:""});
// 新增表單ref
const AddFormRef=ref(null);
// 新增表單
const AddDialog=ref(false);
// 新增按鈕加載
const AddButtonLoading=ref(false);
// 新增表單
const AddForm=reactive({Name:"",Department:"",HireDate:"",Phone:"",Email:"",EmployeeID:""});
// 查看視窗
const SelectUserDialog=ref(false);
// 查看員工當前資料物件
const UserObject=reactive({});
// 要刪除的ID
const DelectID=ref(0);
// 刪除視窗
const DelectDialog=ref(false);
// 刪除加載
const DelectLoading=ref(false);
// 表加載
const tableLoading=ref(false);
// 分頁頁碼
const page=ref(1);
// 存放員工表的陣列
const EmployeeTable=ref([]);
// 獲取員工表前五筆
const GETEmployeeTop5=async()=>{
    try
    {
        page.value=1;
        tableLoading.value=true;
        const res=await axios.get("/EMSEmployee/GETEmployeeTop5");
        if(res.data.message==="查詢員工表前五筆成功")
        {
            EmployeeTable.value=res.data.table;
        }
        tableLoading.value=false;
    }catch(error){
    if (AdminAuth(error)) 
    {
        return;
    }
        tableLoading.value=true;
        ElMessage.error("查詢員工表前五筆發生錯誤");
    }
}
// 分頁查詢
const GetEmployeePagination=async()=>{
    try
    {
        tableLoading.value=true;
        const res=await axios.get(`/EMSEmployee/GetEmployeePagination?page=${page.value}`);
        if(res.data.message==="分頁查詢成功")
        {
            EmployeeTable.value=res.data.table;
        }else if(res.data.message==="分頁暫無資料")
        {
            EmployeeTable.value=res.data.table;
        }
        tableLoading.value=false;
    }catch(error)
    {
        if (AdminAuth(error)) 
        {
            return;
        }
        tableLoading.value=true;
        ElMessage.error("分頁查詢發生錯誤");
    }
}
// 開啟刪除視窗
const GoDelectDialog=(ID)=>{
    DelectID.value=ID;
    DelectDialog.value=true;
}
// 刪除員工資料
const DelectEmployee=async()=>{
    try
    {
        DelectLoading.value=true;
        const res=await axios.post(`/EMSEmployee/DelectEMSEmployee?ID=${DelectID.value}`);
        if(res.data.message==="刪除ID有錯或小於0"){
            ElMessage.error(res.data.message);
        }else if(res.data.message==="刪除成功"){
            ElMessage.success(res.data.message);
            GETEmployeeTop5();
        }
        DelectLoading.value=false;
        DelectDialog.value=false;
    }catch(error){
        if (AdminAuth(error)) 
        {
            return;
        }
        ElMessage.error("刪除失敗");
    }
}
// 查看當前員工資料
const SelectUser=(Row)=>{
    Object.assign(UserObject,Row);
    SelectUserDialog.value=true;
}
// 新增員工資料
const AddEmployee=async()=>{
    try {
    await AddFormRef.value.validate()
    } catch {
    // 驗證失敗，結束這個函式
    return
     }
    try
    {
        AddButtonLoading.value=true;
        const res=await axios.post("/EMSEmployee/AddEmployee",AddForm);
        if(res.data.message==="新增資料不能沒輸入"){
            ElMessage.warning(res.data.message);
        }else if(res.data.message==="該員工資料重複不能新增"){
            ElMessage.warning(res.data.message);
        }else if(res.data.message==="新增員工資料成功"){
            ElMessage.success(res.data.message);
            GETEmployeeTop5();
        }
        AddButtonLoading.value=false;
        AddDialog.value=false;
        AddFormRef.value.resetFields()
    }catch(error){
        if (AdminAuth(error)) 
        {
            return;
        }
        ElMessage.error(error.response.data.message);
        AddButtonLoading.value=false;
    }
}
// 重製表單
const Remake=()=>{
    SearchFormRef.value.resetFields();
    GETEmployeeTop5();
}
// 條件搜尋
const SearchEmployee=async()=>{
    try
    {
         await SearchFormRef.value.validate();
    }catch{
        return;
    }
    try{
        SearchLoading.value=true;
        const res=await axios.get("/EMSEmployee/SearchEmployee",{
        params:{
            Name:SearchForm.Name,
            Department:SearchForm.Department,
            HireDate:SearchForm.HireDate,
            Phone:SearchForm.Phone,
        }
    });
    if(res.data.message==="條件查詢成功"){
        ElMessage.success(res.data.message);
        EmployeeTable.value=res.data.table;
    }
    SearchLoading.value=false;
    }catch(error){
        if (AdminAuth(error)) 
        {
            return;
        }
        ElMessage.error("條件查詢失敗");
    }
}
// 前往修改視窗
const GoUpdateDialog=(Row)=>{
    Object.assign(UpdateForm,Row);
    UpdateDialog.value=true;
}
// 修改員工資料
const UpdateEmployee=async()=>{
    try{
        await UpdateFormRef.value.validate();
    }catch{
        return;
    }
    try{
        UpdateLoading.value=true;
        const res=await axios.post("/EMSEmployee/UpdateEmployee",UpdateForm);
        if(res.data.message==="修改資料不能沒輸入"){
            ElMessage.warning(res.data.message);
        }else if(res.data.message==="修改成功"){
            ElMessage.success(res.data.message);
            GETEmployeeTop5();
        }
        UpdateLoading.value=false;
        UpdateDialog.value=false;
    }catch(error){
        if (AdminAuth(error)) 
        {
            return;
        }
        ElMessage.error(error.response.data.message);
        UpdateLoading.value=false;
    }
}
</script>