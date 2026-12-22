
<template>
  <el-container style="height: 100vh">
    <!-- 表頭 -->
    <el-header class="page-header" height="65px">
      <el-row justify="space-between" align="middle" style="height: 100%">
        <el-col :xs="18" :sm="16">
          <h1 class="h2">企業員工管理系統</h1>
        </el-col>

        <el-col :xs="6" :sm="5" class="right-col">
          <el-dropdown trigger="click">
            <el-button type="primary">
              管理員
              <el-icon class="el-icon--right">
                <ArrowDown />
              </el-icon>
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item>個人中心</el-dropdown-item>
                <el-dropdown-item divided @click.prevent="SignoutDialog=true">登出帳號</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </el-col>
      </el-row>
    </el-header>

    <el-container style="min-height: 0">
      <!-- 左側菜單 -->
      <el-aside width="200px" style="background-color: #263445">
        <el-menu
          background-color="#263445"
          text-color="#DCE6F0"
          active-text-color="#409EFF"
          router
          style="border-right: none"
        >
         <el-sub-menu index="1">
        <template #title>
          員工總管
        </template>  
          <el-menu-item index="/AdminHome/employee">
            <span>員工管理</span>
          </el-menu-item>
           <el-menu-item index="/AdminHome/salary">       
            <span>員工薪資管理</span>
          </el-menu-item>
          <el-menu-item index="/AdminHome/EmployeePosition">       
            <span>員工職位表管理</span>
          </el-menu-item>
         </el-sub-menu>
         <el-sub-menu index="2">
          <template #title>
            連表查詢
          </template>
          <el-menu-item index="/AdminHome/EmployeejoinSalary">員工左連接薪資</el-menu-item>
         </el-sub-menu>
         <el-sub-menu index="3">
          <template #title>
            圖表統計
          </template>
           <el-menu-item index="/AdminHome/EmployeeSatistic">統計圖表</el-menu-item>
         </el-sub-menu>
        </el-menu>
      </el-aside>

      <!-- 主要內容 -->
      <el-main style="background-color: #F5F7FA">
        <RouterView />
      </el-main>
    </el-container>
  </el-container>
  <!-- 登出確認 -->
   <el-dialog v-model="SignoutDialog" width="400px" title="登出確認">
    <h2>請問你是否要登出帳號?</h2>
    <template #footer>
      <el-button @click="Signout()" type="primary">登出</el-button>
      <el-button @click.prevent="SignoutDialog=false" type="success">取消</el-button>
    </template>
   </el-dialog>
</template>

<script setup>
import { RouterView, useRouter } from 'vue-router'
import { ref } from 'vue';
import { ElMessage } from 'element-plus';
import axios from 'axios';
// 登出確認彈窗
const SignoutDialog=ref(false);
// 路由
const router=useRouter();
// 登出加載
const SignoutLoading=ref(false);
// 登出
const Signout=async()=>{
  try{
  SignoutLoading.value=true;
    const res=await axios.post("/EMSUser/Signout");
  if(res.data.message==="登出成功"){
    ElMessage.success(res.data.message);
    router.replace("/login");
  }
  SignoutLoading.value=false;
  }catch(error){
    SignoutLoading.value=false;
    ElMessage.error(error.response.data.message);
    router.push("/login");
  }
}
</script>
<style scoped>
.page-header {
  background-color: #1E3A5F;
  border-bottom: 1px solid #355477;
}

.h2 {
  color: #FFFFFF;
  font-size: 23px;
  font-weight: 600;
  margin: 0;
}

.right-col {
  text-align: right;
}

@media (max-width: 600px) {
  .h2 {
    font-size: 17px;
  }
}
</style>
