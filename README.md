# 📋 Manager Project - Hệ thống quản lý dự án

Hệ thống quản lý dự án (Project Management System) được xây dựng với **Laravel Sanctum** (Backend API) và **Vue.js 3** (Frontend SPA).

## 📁 Cấu trúc dự án

```
manager_project/
├── back-end/          # Laravel API (PHP 8.2+)
├── frontend/          # Vue.js 3 SPA
├── Docker/            # Docker configuration
├── nginx/             # Nginx configuration
└── vendor/            # Composer dependencies
```

## 🚀 Công nghệ sử dụng

### Backend
- **Laravel 11** - PHP Framework
- **Laravel Sanctum** - SPA Authentication (Cookie-based)
- **Spatie Laravel Data** - Data Transfer Objects
- **MySQL 8.0** - Database

### Frontend
- **Vue.js 3** - JavaScript Framework
- **Vue Router** - SPA Routing
- **Axios** - HTTP Client
- **Vite** - Build Tool

## 📦 Cài đặt

### Yêu cầu hệ thống
- PHP >= 8.2
- Composer
- Node.js >= 18
- MySQL 8.0
- Docker (tùy chọn)

### 1. Cài đặt Backend (Laravel + Sanctum)

```bash
# Di chuyển vào thư mục backend
cd back-end

# Cài đặt dependencies
composer install

# Copy file .env
cp .env.example .env

# Generate application key
php artisan key:generate

# Cấu hình database trong file .env
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=laravel
# DB_USERNAME=laravel
# DB_PASSWORD=secret

# Chạy migrations
php artisan migrate

# (Tùy chọn) Chạy seeders
php artisan db:seed

# Khởi động server
php artisan serve --port=8000
```

### 2. Cài đặt Frontend (Vue.js)

```bash
# Di chuyển vào thư mục frontend
cd frontend

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

### 3. Chạy với Docker (Khuyến nghị)

```bash
# Di chuyển vào thư mục Docker
cd Docker

# Build và chạy containers
docker-compose up -d

# Truy cập ứng dụng tại: http://localhost:8000
```

## 🔐 Cấu hình Laravel Sanctum

### File `.env` (Backend)

```env
SANCTUM_STATEFUL_DOMAINS=localhost,localhost:3000,localhost:5173,127.0.0.1,127.0.0.1:8000
SESSION_DOMAIN=localhost
```

### CORS Configuration

Sanctum sử dụng cookie-based authentication cho SPA. Frontend gọi `/sanctum/csrf-cookie` trước khi thực hiện các API calls.

## 📡 API Endpoints

### Authentication (Public)

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| POST | `/api/login` | Đăng nhập |
| POST | `/api/forgot-password` | Quên mật khẩu |
| POST | `/api/reset-password` | Đặt lại mật khẩu |

### Authentication (Protected)

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/profile` | Lấy thông tin profile |
| POST | `/api/logout` | Đăng xuất |

### Users Management (Admin Only)

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/users` | Danh sách users |
| POST | `/api/users` | Tạo user mới |
| PUT | `/api/users/{id}` | Cập nhật user |
| DELETE | `/api/users/{id}` | Xóa user |
| POST | `/api/users/{id}/positions` | Gán positions |
| GET | `/api/users/{id}/positions` | Lấy positions của user |

### Roles Management (Admin Only)

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/roles` | Danh sách roles |
| POST | `/api/roles` | Tạo role mới |
| PUT | `/api/roles/{id}` | Cập nhật role |
| DELETE | `/api/roles/{id}` | Xóa role |

### Projects Management

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/projects` | Danh sách dự án |
| GET | `/api/projects/filter` | Filter dự án |
| POST | `/api/projects` | Tạo dự án mới |
| PUT | `/api/projects/{id}` | Cập nhật dự án |
| DELETE | `/api/projects/{id}` | Xóa dự án |
| POST | `/api/projects/{id}/assign-pm` | Gán Project Manager |
| POST | `/api/projects/{id}/members` | Gán thành viên |
| POST | `/api/projects/{id}/settings` | Thiết lập cấu hình |
| PUT | `/api/projects/{id}/settings` | Cập nhật cấu hình |
| GET | `/api/projects/{id}/schedule` | Lấy lịch trình |
| PUT | `/api/projects/{id}/schedule` | Cập nhật lịch trình |

### Tasks Management

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/tasks` | Danh sách tasks |
| POST | `/api/tasks` | Tạo task mới |
| PUT | `/api/tasks/{id}` | Cập nhật task |
| DELETE | `/api/tasks/{id}` | Xóa task |
| POST | `/api/tasks/{id}/comments` | Thêm comment |
| GET | `/api/tasks/{id}/logs` | Lấy logs của task |

## 🧪 Test API với Postman

### Import Collection

1. Mở Postman
2. Import collection từ file hoặc tạo mới
3. Cấu hình Environment variables:

```
BASE_URL: http://localhost:8000
```

### Quy trình test Authentication

#### Bước 1: Lấy CSRF Cookie
```http
GET {{BASE_URL}}/sanctum/csrf-cookie
```

#### Bước 2: Đăng nhập
```http
POST {{BASE_URL}}/api/login
Content-Type: application/json

{
    "email": "admin@example.com",
    "password": "password"
}
```

#### Bước 3: Gọi các API khác
Sau khi đăng nhập, cookie session sẽ tự động được gửi kèm trong các request tiếp theo.

### Postman Pre-request Script (Tự động lấy CSRF)

```javascript
// Pre-request Script cho collection
pm.sendRequest({
    url: pm.environment.get("BASE_URL") + "/sanctum/csrf-cookie",
    method: "GET"
}, function (err, res) {
    console.log("CSRF cookie fetched");
});
```

### Ví dụ Request

#### Login
```http
POST /api/login
Content-Type: application/json

{
    "email": "user@example.com",
    "password": "password123"
}
```

#### Get Profile
```http
GET /api/profile
Accept: application/json
```

#### Create Project
```http
POST /api/projects
Content-Type: application/json

{
    "name": "New Project",
    "code": "PROJ-001",
    "description": "Mô tả dự án",
    "start_date": "2026-01-01",
    "end_date": "2026-12-31"
}
```

#### Create Task
```http
POST /api/tasks
Content-Type: application/json

{
    "project_id": 1,
    "title": "Task mới",
    "description": "Mô tả task",
    "type_id": 1,
    "priority_id": 2,
    "assignee_id": 1
}
```

## 🖥️ Giao diện Frontend (Vue.js)

### Các trang chính

| Route | Component | Mô tả |
|-------|-----------|-------|
| `/login` | Login.vue | Trang đăng nhập |
| `/forgot` | ForgotPassword.vue | Quên mật khẩu |
| `/reset` | ResetPassword.vue | Đặt lại mật khẩu |
| `/dashboard` | AdminDashboard.vue | Dashboard quản trị |

### Các tính năng giao diện

- ✅ **Login Page**: Form đăng nhập với email/password, remember me
- ✅ **Forgot Password**: Form yêu cầu reset mật khẩu
- ✅ **Reset Password**: Form đặt lại mật khẩu mới
- ✅ **Admin Dashboard**: 
  - Sidebar navigation (Projects, Tasks, Work Logs, Performance, Users, Positions, Roles)
  - Projects grid view với thông tin chi tiết
  - Pagination

### API Integration

Frontend sử dụng Axios với interceptor tự động lấy CSRF token:

```javascript
// frontend/js/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  withCredentials: true,  // Quan trọng: gửi cookie
});

// Tự động lấy CSRF cookie trước request đầu tiên
api.interceptors.request.use(async (config) => {
  if (!csrfFetched && !config.url.includes('/sanctum/csrf-cookie')) {
    await api.get('/sanctum/csrf-cookie');
    csrfFetched = true;
  }
  return config;
});
```

## 📊 Database Schema

### Các bảng chính

- **users** - Người dùng
- **positions** - Vị trí công việc
- **user_positions** - Quan hệ user-position
- **roles** - Vai trò trong dự án
- **projects** - Dự án
- **project_members** - Thành viên dự án
- **project_member_roles** - Vai trò của thành viên
- **tasks** - Công việc/Issues
- **task_statuses** - Trạng thái task
- **task_types** - Loại task
- **task_priorities** - Độ ưu tiên task
- **task_comments** - Bình luận task
- **task_logs** - Lịch sử thay đổi task

## 🏗️ Kiến trúc Backend

```
app/
├── Data/              # DTOs (Data Transfer Objects)
├── Events/            # Events
├── Exceptions/        # Custom Exceptions
├── Http/
│   ├── Controllers/   # API Controllers
│   ├── Middleware/    # Middleware (admin check, etc.)
│   └── Requests/      # Form Requests
├── Jobs/              # Queue Jobs
├── Listeners/         # Event Listeners
├── Models/            # Eloquent Models
├── Policies/          # Authorization Policies
├── Providers/         # Service Providers
├── Repositories/      # Repository Pattern
└── Services/          # Business Logic Services
```

## 🧪 Chạy Tests

```bash
cd back-end

# Chạy tất cả tests
php artisan test

# Chạy với coverage
php artisan test --coverage
```

## 📝 Ghi chú

- Đảm bảo CORS đã được cấu hình đúng trong `config/cors.php`
- Frontend phải gửi `withCredentials: true` để nhận cookies
- Prefix API: `/api/*`
- Authentication: Cookie-based (không cần Bearer token cho SPA)

## 👥 Tác giả

2NF INTERN Team


