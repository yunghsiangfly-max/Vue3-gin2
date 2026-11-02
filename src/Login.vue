<template>
  <el-container class="Login">
    <el-header></el-header>
    <el-main>
      <el-row justify="center">
        <el-col :xs="24" :sm="16" :md="12" :lg="8" :xl="8">
          <el-card style="height: 300px;">
            <h1 class="MyH1">企業員工管理系統</h1>

            <el-form
              ref="LoginForm"
              :model="User"
              :rules="Rules"
            >
              <el-form-item prop="UserName">
                <el-input
                  v-model="User.UserName"
                  placeholder="請輸入用戶名"
                ></el-input>
              </el-form-item>

              <el-form-item prop="PassWord">
                <el-input
                  v-model="User.PassWord"
                  placeholder="請輸入用戶密碼"
                  show-password
                ></el-input>
              </el-form-item>

              <el-form-item prop="Perm">
                <el-select
                  v-model="User.Perm"
                  placeholder="請選擇權限"
                  style="width: 100%;"
                >
                  <el-option value="管理員" label="管理員"></el-option>
                  <el-option value="用戶" label="用戶"></el-option>
                </el-select>
              </el-form-item>

              <el-row :gutter="5" style="margin-top: 35px;">
                <el-col :span="12">
                  <el-button
                    class="MyButton"
                    type="primary"
                    :loading="LoginButtonLoading"
                    @click="LoginSubmit"
                  >
                    登入
                  </el-button>
                </el-col>

                <el-col :span="12">
                  <el-button
                    class="MyButton"
                    type="success"
                    @click="GoRegister()"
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
</template>

<script setup>
import axios from 'axios';
import { ElMessage } from 'element-plus';
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';

// 用戶登入的表單
const User = reactive({
  UserName: "",
  PassWord: "",
  Perm: ""
});

// 登入按鈕加載
const LoginButtonLoading = ref(false);

// 表單實例
const LoginForm = ref(null);

const router = useRouter();

// 表單驗證規則
const Rules = reactive({
  UserName: [
    {
      required: true,
      message: "請輸入用戶名",
      trigger: "blur"
    }
  ],
  PassWord: [
    {
      required: true,
      message: "請輸入用戶密碼",
      trigger: "blur"
    }
  ],
  Perm: [
    {
      required: true,
      message: "請選擇權限",
      trigger: "change"
    }
  ]
});

// 登入表單驗證
const LoginSubmit = () => {
  LoginForm.value.validate(async(Valid) => {
    if (Valid) 
    {
      LoginButtonLoading.value=true;
      const res=await axios.get("/EMSUser/Login",{params:{
          UserName:User.UserName,
          PassWord:User.PassWord,
          Perm:User.Perm,
      }});
      if(res.data.message==="用戶名或者帳號不能沒輸入"){
        ElMessage.warning(res.data.message);
      }else if(res.data.message==="權限不能沒選擇"){
        ElMessage.warning(res.data.message);
      }else if(res.data.message==="帳號不存在"){
        ElMessage.warning(res.data.message);
      }else if(res.data.message==="密碼錯誤"){
        ElMessage.error(res.data.message);
      }else if(res.data.message==="權限錯誤"){
        ElMessage.error(res.data.message);
      }else if(res.data.message==="登入成功,歡迎"){
        if(res.data.perm=="管理員"){
          ElMessage.success(res.data.message);
          router.push("/AdminHome");
        }
      }
      LoginButtonLoading.value=false;
    } else {
      ElMessage.error("表單驗證失敗");
    }
  });
};

// 前往註冊頁面
const GoRegister = () => {
  router.push("/register");
};
</script>

<style scoped>
.Login {
  background-color: #87CEEB;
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
