<template>
  <div class="auth-page">
    <div class="auth-box">
      <div class="brand">REDMINE<br /><span class="desc">mobile project management</span></div>
      <h2>Reset Password</h2>
      <form @submit.prevent="submit">
        <label class="field-label">Password <span class="required">*</span></label>
        <div class="password-row">
          <input v-model="password" :type="show1 ? 'text' : 'password'" required />
          <button type="button" class="eye" @click="show1 = !show1">{{ show1 ? 'Hide' : 'Show' }}</button>
        </div>
        <label class="field-label">Confirmation Password</label>
        <div class="password-row">
          <input v-model="password_confirmation" :type="show2 ? 'text' : 'password'" required />
          <button type="button" class="eye" @click="show2 = !show2">{{ show2 ? 'Hide' : 'Show' }}</button>
        </div>
        <button class="btn-action" type="submit">Save</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';

const password = ref('');
const password_confirmation = ref('');
const show1 = ref(false);
const show2 = ref(false);

async function submit() {
  try {
    await axios.post('/api/reset-password', {
      password: password.value,
      password_confirmation: password_confirmation.value,
    });
    alert('Đặt lại mật khẩu thành công!');
  } catch (e) {
    alert('Đặt lại mật khẩu thất bại!');
  }
}
</script>

<style scoped>
.auth-page { display:flex; align-items:center; justify-content:center; min-height:80vh; }
.auth-box { width:520px; max-width:92%; background:#fff; padding:48px; border-radius:6px; box-shadow:0 4px 20px rgba(0,0,0,0.05); text-align:left; }
.brand { text-align:center; color:#e53935; font-weight:700; font-size:24px; margin-bottom:8px; }
.brand .desc { color:#888; font-size:12px; font-weight:400; display:block; }
h2 { text-align:left; margin:12px 0 20px; color:#333; }
.field-label { display:block; margin-bottom:6px; color:#666; font-size:14px; }
input[type="password"], input[type="text"] { width:100%; padding:12px 14px; border:1px solid #e6e6e6; border-radius:6px; margin-bottom:14px; }
.password-row { display:flex; gap:8px; align-items:center; }
.password-row .eye { background:transparent; border:none; color:#999; cursor:pointer; }
.btn-action { display:block; width:100%; padding:14px 20px; background:#ff4444; color:white; border:none; border-radius:28px; font-weight:600; font-size:16px; cursor:pointer; }
</style>
