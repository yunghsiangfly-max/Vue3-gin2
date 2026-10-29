
<template>
  <div class="page-container">
    <el-container>
      <el-main>
        <!-- 表單響應式布局 -->
        <el-row justify="center">
          <el-col
            :xs="22"
            :sm="16"
            :md="10"
            :lg="8"
            :xl="6"
          >
            <!-- 登入卡片 -->
            <el-card shadow="always" class="login-card">

              <h2 class="login-title">企業員工管理系統</h2>
              <p class="login-subtitle">歡迎登入，請輸入您的帳號資訊</p>

              <el-form :model="LoginForm">
                <!-- 用戶名 -->
                <el-form-item prop="UserName">
                  <el-input
                    v-model="LoginForm.UserName"
                    placeholder="請輸入用戶名"
                    size="large"
                    clearable
                  />
                </el-form-item>

                <!-- 用戶密碼 -->
                <el-form-item prop="PassWord">
                  <el-input
                    v-model="LoginForm.PassWord"
                    placeholder="請輸入用戶密碼"
                    type="password"
                    show-password
                    size="large"
                  />
                </el-form-item>

                <!-- 按鈕響應式布局 -->
                <el-row :gutter="12">
                  <el-col :span="12">
                    <el-button
                      type="primary"
                      size="large"
                      style="width: 100%;"
                    >
                      登入
                    </el-button>
                  </el-col>

                  <el-col :span="12">
                    <el-button
                      size="large"
                      style="width: 100%;"
                    >
                      註冊
                    </el-button>
                  </el-col>
                </el-row>

              </el-form>
            </el-card>
          </el-col>
        </el-row>
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
import { reactive } from 'vue';

const LoginForm = reactive({
  UserName: '',
  PassWord: ''
});
</script>

<style scoped>
/* 頁面滿版背景 */
.page-container {
  width: 100%;
  min-height: 100vh;
  background-color: #E0F7FA;
}

/* 登入卡片 */
.login-card {
  margin-top: 10vh;
  border-radius: 12px;
}

/* 標題 */
.login-title {
  text-align: center;
  margin: 5px 0 10px;
  color: #303133;
}

/* 副標題 */
.login-subtitle {
  text-align: center;
  color: #909399;
  font-size: 14px;
  margin-bottom: 25px;
}
</style>
