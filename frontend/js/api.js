import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  withCredentials: true,
});

let csrfFetched = false;

api.interceptors.request.use(async (config) => {
  if (!csrfFetched && !config.url.includes('/sanctum/csrf-cookie')) {
    await api.get('/sanctum/csrf-cookie');
    csrfFetched = true;
  }
  return config;
});

export default api;
