# Frontend - Manager Project

Giao diện người dùng cho hệ thống quản lý dự án, xây dựng với Vue.js 3 và Vite.

## Yêu cầu

- Node.js >= 18
- npm hoặc yarn

## Cài đặt

```bash
# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build production
npm run build
```

## Cấu trúc thư mục

```
frontend/
├── js/
│   ├── api.js         # Axios instance với CSRF interceptor
│   ├── app.js         # Vue app entry
│   ├── App.vue        # Root component
│   ├── bootstrap.js   # Bootstrap utilities
│   ├── router.js      # Vue Router configuration
│   └── Pages/         # Page components
│       ├── Login.vue
│       ├── ForgotPassword.vue
│       ├── ResetPassword.vue
│       └── AdminDashboard.vue
├── css/
│   └── app.css        # Global styles
├── public/            # Static assets
├── views/
│   └── app.blade.php  # Blade template
└── index.html         # Vite entry HTML
```

## Các trang

| Route | Component | Mô tả |
|-------|-----------|-------|
| `/login` | Login.vue | Đăng nhập |
| `/forgot` | ForgotPassword.vue | Quên mật khẩu |
| `/reset` | ResetPassword.vue | Đặt lại mật khẩu |
| `/dashboard` | AdminDashboard.vue | Dashboard quản trị |

## Tích hợp API (Laravel Sanctum)

Frontend sử dụng cookie-based authentication với Laravel Sanctum:

```javascript
// api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  withCredentials: true,  // Quan trọng: gửi cookie
});

// Tự động lấy CSRF token trước request
api.interceptors.request.use(async (config) => {
  if (!csrfFetched) {
    await api.get('/sanctum/csrf-cookie');
    csrfFetched = true;
  }
  return config;
});
```

## Tính năng giao diện

- **Login**: Form đăng nhập với email/password, remember me, show/hide password
- **Dashboard**: 
  - Sidebar navigation
  - Projects grid view
  - Progress bars
  - Pagination
- **Responsive design**

## Scripts

```bash
npm run dev    # Development server
npm run build  # Production build
```

## Lưu ý

- Đảm bảo backend đang chạy tại `http://localhost:8000`
- CORS phải được cấu hình đúng ở backend
- `withCredentials: true` là bắt buộc để gửi cookies
