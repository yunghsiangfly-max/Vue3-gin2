<template>
<el-container class="Login">
      <el-header></el-header>
      <el-main>
        <el-row justify="center">
          <el-col :xs="24" :sm="16" :md="12" :lg="8" :xl="8">
            <el-card style="height: 300px;">
                <h1 class="MyH1">企業員工管理系統</h1>
                <el-form :model="User">
                  <el-form-item prop="UserName" >
                  <el-input v-model="User.UserName" placeholder="請輸入用戶名"></el-input>
                </el-form-item>
                 <el-form-item prop="PassWord" >
                  <el-input v-model="User.PassWord" placeholder="請輸入用戶密碼" show-password></el-input>
                </el-form-item>
                <el-row :gutter="5" style="margin-top: 35px;">
                  <el-col :span="12">
                    <el-button class="MyButton" type="primary" :loading="LoginButtonLoading">登入</el-button>
                  </el-col>
                  <el-col :span="12">
                    <el-button class="MyButton" type="success">註冊</el-button>
                  </el-col>
                </el-row>
                </el-form>
            </el-card>
          </el-col>
        </el-row>        
      </el-main>
    </el-container>
</template>
<script setup>
import { reactive, ref } from 'vue';
// 用戶登入的表單       帳號       密碼
const User=reactive({UserName:"",PassWord:""});
// 登入按鈕加載
const LoginButtonLoading=ref(false);
</script>
<style scoped>
.Login{
    background-color: #87CEEB;
    width: 100%;
    min-height: 100vh;
}
.MyH1{
    text-align: center; 
    margin-bottom:20px;
    color: #025271;
}
.MyButton{
    width: 100%;
}
</style>