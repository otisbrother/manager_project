<template>
  <div class="login-page">
    <div class="login-box">
      <div class="brand">REDMINE</div>
      <h2>Log in</h2>
      <form @submit.prevent="submit">
        <label class="field-label">Email address <span class="required">*</span></label>
        <input v-model="form.email" type="email" placeholder="" />

        <label class="field-label">Password <span class="required">*</span></label>
        <div class="password-row">
          <input v-model="form.password" :type="show ? 'text' : 'password'" />
          <button type="button" class="eye" @click="show = !show">{{ show ? 'Hide' : 'Show' }}</button>
        </div>

        <div class="remember-row">
          <label><input type="checkbox" v-model="form.remember" /> Remember me</label>
        </div>

        <button class="btn-login" type="submit">Log in</button>

        <a class="forgot" href="#">Forgot your password</a>
      </form>
    </div>
  </div>
</template>


<script setup>
import { reactive, ref } from 'vue';
import axios from 'axios';

const form = reactive({ email: '', password: '', remember: true });
const show = ref(false);

async function submit() {
  try {
    await axios.get('/sanctum/csrf-cookie');
    await axios.post('/api/login', {
      email: form.email,
      password: form.password,
      remember: form.remember,
    });
    alert('Đăng nhập thành công!');
    // window.location.href = '/app'; // hoặc chuyển sang dashboard
  } catch (e) {
    alert('Đăng nhập thất bại!');
  }
}
</script>

<style scoped>
.login-page { display:flex; align-items:center; justify-content:center; min-height:80vh; }
.login-box { width:520px; max-width:92%; background:#fff; padding:48px; border-radius:6px; box-shadow:0 4px 20px rgba(0,0,0,0.05); text-align:left; }
.brand { text-align:center; color:#e53935; font-weight:700; font-size:24px; margin-bottom:8px; }
h2 { text-align:left; margin:12px 0 20px; color:#333; }
.field-label { display:block; margin-bottom:6px; color:#666; font-size:14px; }
input[type="email"], input[type="password"], input[type="text"] { width:100%; padding:12px 14px; border:1px solid #e6e6e6; border-radius:6px; margin-bottom:14px; }
.password-row { display:flex; gap:8px; align-items:center; }
.password-row .eye { background:transparent; border:none; color:#999; cursor:pointer; }
.remember-row { margin-bottom:18px; color:#444; }
.btn-login { display:block; width:100%; padding:14px 20px; background:#ff4444; color:white; border:none; border-radius:28px; font-weight:600; font-size:16px; cursor:pointer; }
.forgot { display:block; margin-top:12px; color:#ff4444; text-align:center; font-size:14px; text-decoration:none; }
</style>
