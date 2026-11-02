<template>
 <el-container class="register">
      <el-header></el-header>
      <el-main>
        <el-row  justify="center">
          <el-col :span="7">
            <el-card>
                <h1 class="MyH1">企業員工管理系統註冊帳號</h1>
                <el-form :model="User">
                    <el-form-item prop="UserName">
                    <el-input v-model="User.UserName" placeholder="請輸入用戶名"></el-input>
                    </el-form-item>
                    <el-form-item prop="PassWord">
                    <el-input v-model="User.PassWord" placeholder="請輸入用戶密碼"></el-input>
                    </el-form-item>
                    <el-form-item prop="Perm" >
                    <el-select v-model="User.Perm" placeholder="請選擇權限">
                      <el-option label="用戶" value="用戶"></el-option>
                    </el-select>
                    </el-form-item>
                    <el-row :gutter="5">
                      <el-col :span="12">
                        <el-button class="MyButton" type="primary">註冊</el-button>
                      </el-col>
                      <el-col :span="12">
                        <el-button class="MyButton" type="success" @click="GoLogin()">返回</el-button>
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
import { reactive } from 'vue';
import { useRouter } from 'vue-router';
// 註冊帳號
const User=reactive({UserName:"",PassWord:"",Perm:""});
const router=useRouter();
// 前往登入頁面
const GoLogin=()=>{
    router.push("/login");
}
</script>
<style scoped>
.register{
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