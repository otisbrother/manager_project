<template>
  <div class="auth-page">
    <div class="auth-box">
      <div class="brand">REDMINE<br /><span class="desc">mobile project management</span></div>
      <h2>Forgot Password</h2>
      <form @submit.prevent="submit">
        <label class="field-label">Email address <span class="required">*</span></label>
        <input v-model="email" type="email" required />
        <button class="btn-action" type="submit">Send</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';

const email = ref('');

const emit = defineEmits(['reset']);
async function submit() {
  try {
    await axios.post('/api/forgot-password', { email: email.value });
    emit('reset');
  } catch (e) {
    alert('Gửi email thất bại!');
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
input[type="email"] { width:100%; padding:12px 14px; border:1px solid #e6e6e6; border-radius:6px; margin-bottom:18px; }
.btn-action { display:block; width:100%; padding:14px 20px; background:#ff4444; color:white; border:none; border-radius:28px; font-weight:600; font-size:16px; cursor:pointer; }
</style>
