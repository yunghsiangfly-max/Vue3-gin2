<template>
  <el-container class="register">
    <el-header></el-header>

    <el-main>
      <el-row justify="center">
        <el-col :xs="22" :sm="16" :md="10" :lg="7">
          <el-card>
            <h1 class="MyH1">企業員工管理系統註冊帳號</h1>

            <el-form
              ref="formRef"
              :model="User"
              :rules="rules"
              label-position="top"
            >
              <el-form-item label="用戶名" prop="UserName">
                <el-input
                  v-model="User.UserName"
                  placeholder="請輸入用戶名"
                />
              </el-form-item>

              <el-form-item label="密碼" prop="PassWord">
                <el-input
                  v-model="User.PassWord"
                  type="password"
                  placeholder="請輸入用戶密碼"
                  show-password
                />
              </el-form-item>

              <el-form-item label="權限" prop="Perm">
                <el-select
                  v-model="User.Perm"
                  placeholder="請選擇權限"
                  style="width: 100%"
                >
                  <el-option label="用戶" value="用戶" />
                </el-select>
              </el-form-item>

              <el-row :gutter="5">
                <el-col :span="12">
                  <el-button
                    class="MyButton"
                    type="primary"
                    @click="Register"
                  >
                    註冊
                  </el-button>
                </el-col>

                <el-col :span="12">
                  <el-button
                    class="MyButton"
                    type="success"
                    @click="GoLogin"
                  >
                    返回
                  </el-button>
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
import axios from 'axios';
import { ElMessage } from 'element-plus';
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const formRef = ref();

const User = reactive({
  UserName: '',
  PassWord: '',
  Perm: ''
});

// 表單必填規則
const rules = {
  UserName: [
    {
      required: true,
      message: '用戶名不能沒輸入',
      trigger: 'blur'
    }
  ],
  PassWord: [
    {
      required: true,
      message: '密碼不能沒輸入',
      trigger: 'blur'
    }
  ],
  Perm: [
    {
      required: true,
      message: '權限不能沒選擇',
      trigger: 'change'
    }
  ]
};

// 前往登入頁面
const GoLogin = () => {
  router.push('/login');
};

// 註冊帳號
const Register = async () => {
  try {
    // 驗證通過才會繼續執行註冊
    await formRef.value.validate();

    const res = await axios.post('/EMSUser/Register', User);

    if (res.data.messag === '帳號不能重複註冊') {
      ElMessage.warning(res.data.message);
    } else if (res.data.message === '註冊帳號成功') {
      ElMessage.success(res.data.message);
      router.push('/login');
    } else {
      ElMessage.warning(res.data.message);
    }
  } catch (error) {
    // 表單驗證失敗時，Element Plus 會顯示欄位錯誤訊息
    if (error?.response) {
      ElMessage.error('註冊帳號失敗');
    }
  }
};
</script>

<style scoped>
.register {
  background-color: #87ceeb;
  width: 100%;
  min-height: 100vh;
}

.MyH1 {
  text-align: center;
  margin-bottom: 20px;
  color: #025271;
}

.MyButton {
  width: 100%;
}
</style>