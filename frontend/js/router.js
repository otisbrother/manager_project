import { createRouter, createWebHistory } from 'vue-router';
import Login from './Pages/Login.vue';
import ForgotPassword from './Pages/ForgotPassword.vue';
import ResetPassword from './Pages/ResetPassword.vue';
import AdminDashboard from './Pages/AdminDashboard.vue';

const routes = [
  { path: '/login', component: Login },
  { path: '/forgot', component: ForgotPassword },
  { path: '/reset', component: ResetPassword },
  { path: '/dashboard', component: AdminDashboard },
  { path: '/', redirect: '/login' },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
