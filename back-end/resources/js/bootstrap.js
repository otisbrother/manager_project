import axios from 'axios';
window.axios = axios;

window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
// Allow sending cookies for Laravel Sanctum (CSRF cookie)
window.axios.defaults.withCredentials = true;
