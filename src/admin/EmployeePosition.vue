<template>
<!-- 之後存放搜尋表單 -->
<el-card>
<!-- 搜尋表單 -->
<el-form
  :model="SearchEmployeeForm"
  :rules="SearchEmployeeRules"
  ref="SearchEmployeeFormRef"
  label-width="auto"
>
  <el-row :gutter="10">
    <!-- 員工編號 -->
    <el-col :xs="24" :sm="12" :md="12" :lg="6">
      <el-form-item label="員工編號" prop="EmployeeID">
        <el-input-tag
          v-model="SearchEmployeeForm.EmployeeID"
          placeholder="請輸入員工編號，按 Enter 新增"
          clearable
          style="width: 100%"
        />
      </el-form-item>
    </el-col>
    <!-- 員工職位 -->
    <el-col :xs="24" :sm="12" :md="12" :lg="6">
      <el-form-item label="員工職位" prop="Position">
        <el-select
         v-model="SearchEmployeeForm.Position" 
          multiple
          clearable
          collapse-tags
          collapse-tags-tooltip
          placeholder="請選擇員工職位"
          style="width: 100%"
        >
          <el-option
            v-for="item in PositionOptions"
            :key="item"
            :label="item"
            :value="item"
          />
        </el-select>
      </el-form-item>
    </el-col>
    <!-- 搜尋按鈕 -->
     <el-col :xs="24" :sm="12" :md="12" :lg="6">
        <el-button type="success" @click="SelectEmployeePosition()" :loading="SearchButtonLoading">搜尋</el-button>
        <el-button type="info" @click="Remake()">重製</el-button>
        <el-button @click="AddDialog = true" type="primary">新增</el-button>
     </el-col>
  </el-row>
</el-form>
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
        <el-button @click="GoDelectDialog(scope.row.ID)" type="danger">刪除</el-button>
        <el-button @click="GoUpdateDialog(scope.row)">修改</el-button>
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
<el-dialog title="檢視員工職位表" width="500px" v-model="SelectDialog" >
<el-descriptions border :column="3">
  <el-descriptions-item label="索引">{{SelectForm.ID}}</el-descriptions-item>
  <el-descriptions-item label="員工編號">{{SelectForm.EmployeeID}}</el-descriptions-item>
  <el-descriptions-item label="職位表">{{SelectForm.Position}}</el-descriptions-item>
</el-descriptions>
<template #footer>
<el-button @click.prevent="SelectDialog=false" type="primary">關閉</el-button>
</template>
</el-dialog>
<!-- 刪除視窗開啟 -->
<el-dialog v-model="DelectDialog" title="刪除職位" width="400px">
<p>是否要刪除該筆員工職位資料?</p>
<template #footer>
<el-button type="danger" :loading="DeleteButtonaLoading" @click="DelectEmployeePosition()">刪除</el-button>
<el-button type="primary" @click.prevent="DelectDialog=false">取消</el-button>
</template>
</el-dialog>
<!-- 新增視窗 -->
<el-dialog
  v-model="AddDialog"
  title="新增員工職位"
  width="500"
  @closed="AddFormref?.resetFields()"
>
  <el-form
    ref="AddFormref"
    :model="AddForm"
    :rules="PositionRules"
    label-width="100px"
  >
    <!-- 員工編號 -->
    <el-form-item label="員工編號" prop="EmployeeID">
      <el-input
        v-model="AddForm.EmployeeID"
        placeholder="請輸入員工編號"
        clearable
      />
    </el-form-item>

    <!-- 員工職位 -->
    <el-form-item label="員工職位" prop="Position">
      <el-select
        v-model="AddForm.Position"
        placeholder="請選擇員工職位"
        clearable
        style="width: 100%"
      >
        <el-option
          v-for="item in PositionOptions"
          :key="item"
          :label="item"
          :value="item"
        />
      </el-select>
    </el-form-item>
  </el-form>

  <template #footer>
    <el-button @click="AddDialog = false">
      取消
    </el-button>

    <el-button
      type="primary"
      :loading="AddLoading"
      @click="AddEmployeePosition"
    >
      新增
    </el-button>
  </template>
</el-dialog>
<!-- 修改彈窗 -->
<el-dialog title="修改員工職位表資料" v-model="UpdateDialog" width="400px">
<el-form :model="UpdateForm" :rules="PositionRules" ref="UpdateFormref">
<el-form-item prop="EmployeeID" label="編號:">
  <el-input v-model="UpdateForm.EmployeeID" placeholder="請輸入員工編號"></el-input>
</el-form-item>
<el-form-item prop="Position" label="部門:">
  <el-select v-model="UpdateForm.Position" placeholder="請選擇部門:">
    <el-option v-for="item in PositionOptions" :label="item" :value="item" :key="item"></el-option>
  </el-select>
</el-form-item>
</el-form>
<template #footer>
<el-button @click="UpdateEmployeePosition()" type="primary" :loading="UpdateButtonLoading">修改</el-button>
<el-button @click.prevent="UpdateDialog=false" type="success">取消</el-button>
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
// 修改按鈕加載
const UpdateButtonLoading=ref(false);
// 修改表單ref
const UpdateFormref=ref(null);
// 修改表單
const UpdateForm=ref({ID:0,EmployeeID:"",Position:""});
// 修改視窗
const UpdateDialog=ref(false);
// 新增視窗
const AddDialog=ref(false);
// 新增表單ref
const AddFormref=ref(null);
// 防止重複點擊新增
const AddLoading = ref(false);
// 新增表單驗證規則
const PositionRules = {
  EmployeeID: [
    {
      required: true,
      message: "請輸入員工編號",
      trigger: "blur",
    },
    {
      whitespace: true,
      message: "員工編號不能只輸入空白",
      trigger: "blur",
    },
  ],

  Position: [
    {
      required: true,
      message: "請選擇員工職位",
      trigger: "change",
    },
  ],
};
// 新增表單
const AddForm=reactive({EmployeeID:"",Position:""});
// 搜尋按鈕加載
const SearchButtonLoading=ref(false);
// 取得表單元件
const SearchEmployeeFormRef = ref(null)
// 員工職位選項：相同職位只保留一個
const PositionOptions = [
  "全端工程師",
  "財務專員",
  "業務代表",
  "會計專員",
  "行銷企劃專員",
  "人資專員",
  "行政專員",
  "總務主任",
  "管理部經理",
  "前端工程師",
  "後端工程師",
  "資料庫管理師",
]
// 員工職位表單
const SearchEmployeeForm = reactive({
  EmployeeID: [], // 員工編號，多選
  Position: [],   // 職位
})
// 表單驗證規則
const SearchEmployeeRules = reactive({
  EmployeeID: [
    {
      type: "array",
      required: true,
      min: 1,
      message: "請至少選擇一個員工編號",
      trigger: "change",
    },
  ],
})
// 刪除加載
const DeleteButtonaLoading=ref(false);
// 刪除編號索引
const DelectID=ref(0);
// 刪除視窗
const DelectDialog=ref(false);
// 檢視表單
const SelectForm=reactive({});
// 檢視彈窗
const SelectDialog=ref(false);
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
        page.value=1;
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
        if(AdminAuth(error)){
            return;
        }
        ElMessage.error(error.response.data.message);
    }
}
// 開啟檢視視窗
const GoSearchRowDialog=(Row)=>{
    Object.assign(SelectForm,Row);
    console.log(SelectForm);
    SelectDialog.value=true;
}
// 開啟刪除視窗
const GoDelectDialog=(ID)=>{
    DelectID.value=ID;
    DelectDialog.value=true;
    console.log(DelectID.value);
}
// 刪除職位表資料
const DelectEmployeePosition=async()=>{
    try
    {
        DeleteButtonaLoading.value=true;
        const res = await axios.post("/EmployeePosition/DelectEmployeePosition", {}, {
        params: {
            ID: DelectID.value
        }});
        if(res.data.message==="刪除員工資料表成功"){
            ElMessage.success(res.data.message);
            GetEmployeePositionTop5();
        }
        DelectDialog.value=false;
        DeleteButtonaLoading.value=false;
    }catch(error)
    {
        if(AdminAuth(error)){
            return;
        }
        ElMessage.error(error.response.data.message);
    }
}
// 條件查詢
const SelectEmployeePosition=async()=>{
    try{
        await SearchEmployeeFormRef.value.validate();
    }catch{
        return;
    }
    try{
        TableLoading.value=true;
        SearchButtonLoading.value=true;
        const res=await axios.post("/EmployeePosition/SelectEmployeePosition",SearchEmployeeForm);
        if(res.data.message==="搜尋不到符合條件的資料")
        {
            ElMessage(res.data.message);
            PositionTable.value=res.data.table;
        }else if(res.data.message==="條件查詢成功")
        {
            ElMessage.success(res.data.message);
            PositionTable.value=res.data.table;
        }
        TableLoading.value=false;
        SearchButtonLoading.value=false;
    }catch(error){
        if(AdminAuth(error)){
            return;
        }
        ElMessage.error(error.response.data.message);
        TableLoading.value=false;
        SearchButtonLoading.value=false;
    }
}
// 重製
const Remake=async()=>{
    await SearchEmployeeFormRef.value.resetFields();
    GetEmployeePositionTop5();
    ElMessage.success("重製表單以及表格成功");
}
// 新增員工職位一筆資料
const AddEmployeePosition=async()=>{
    try{
        await AddFormref.value.validate();
    }catch{
        return;
    }
    try{
        AddLoading.value=true;
        const res=await axios.post("/EmployeePosition/AddEmployeePosition",AddForm);
        if(res.data.message==="新增成功"){
            ElMessage.success(res.data.message);
            GetEmployeePositionTop5();
        }
    }catch(error){
        if(AdminAuth(error)){
            return;
        };
        ElMessage.error(error.response.data.message);
    }finally{
        AddLoading.value=false;
        AddDialog.value=false;
    }
}
// 開啟修改表單
const GoUpdateDialog=(Row)=>{
  Object.assign(UpdateForm.value,Row);
  console.log(UpdateForm);
  UpdateDialog.value=true;
}
// 確認修改員工資料
const UpdateEmployeePosition=async()=>{
  try
  {
    await UpdateFormref.value.validate();
  }catch{
    return;
  }
  try
  {
    UpdateButtonLoading.value=true;
    const res=await axios.post("/EmployeePosition/UpdateEmployeePosition",UpdateForm.value);
    if(res.data.message==="員工職位表修改成功"){
      ElMessage.success(res.data.message);
      GetEmployeePositionTop5();
    }
  }catch(error){
     if(AdminAuth(error)){
            return;
      };
    ElMessage.error(error.response.data.message);
  }finally{
    UpdateDialog.value=false;
    UpdateButtonLoading.value=false;
  }
}
</script>