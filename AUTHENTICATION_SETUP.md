# Implementasi JWT Authentication - Frontend

## File yang Dibuat

### 1. **src/client/AuthClient.js**
Client untuk API authentication dengan fitur:
- `register(name, email, password)` - Register user baru
- `login(email, password)` - Login user
- `getMe(token)` - Ambil data user yang login
- `logout()` - Logout dan hapus token dari localStorage
- `saveToken(token)` - Simpan token di localStorage
- `getToken()` - Ambil token dari localStorage
- `saveUser(user)` - Simpan data user di localStorage
- `getUser()` - Ambil data user dari localStorage
- `isAuthenticated()` - Cek apakah user sudah login

### 2. **src/context/AuthContext.js**
React Context untuk state management authentication:
- `AuthProvider` - Provider component untuk membungkus aplikasi
- `useAuth()` - Custom hook untuk akses auth state dan functions
- Menyimpan: `user`, `token`, `loading`, `isAuthenticated`
- Functions: `register()`, `login()`, `logout()`

### 3. **src/component/ProtectedRoute.js**
Component untuk protected routes yang hanya bisa diakses jika sudah login.

### 4. **src/page/Login.js**
Halaman Login dengan:
- Form input email dan password
- Validasi form
- Error handling
- Redirect ke home jika login berhasil
- Link ke halaman register

### 5. **src/page/Register.js**
Halaman Registrasi dengan:
- Form input name, email, password, confirm password
- Validasi form lengkap
- Error handling
- Redirect ke home jika register berhasil
- Link ke halaman login

### 6. **src/styles/auth.css**
Styling untuk halaman login dan register:
- Auth container dengan gradient background
- Form styling
- Button styling
- Alert styling
- Responsive design untuk mobile

## Update pada File Existing

### **src/App.js**
- Import AuthProvider, useAuth, Login, Register
- Wrap aplikasi dengan `<AuthProvider>`
- Tambah conditional rendering untuk navbar (user info & logout button)
- Proteksi routes - products hanya bisa diakses jika login
- Redirect login/register ke home jika sudah login

### **src/styles.css**
- Update navbar styling untuk layout left-right
- Tambah styling untuk navbar user, logout button

## Flow Aplikasi

### Register:
1. User ke halaman `/register`
2. Isi form (name, email, password, confirm password)
3. Submit → API POST `/api/auth/register`
4. Simpan token & user data ke localStorage
5. Redirect ke home (`/`)

### Login:
1. User ke halaman `/login`
2. Isi form (email, password)
3. Submit → API POST `/api/auth/login`
4. Simpan token & user data ke localStorage
5. Redirect ke home (`/`)

### Protected Routes:
- Routes `/products*` hanya accessible jika `isAuthenticated = true`
- Jika belum login, redirect ke `/login`

### Logout:
- Click button "Logout" di navbar
- Hapus token & user data dari localStorage
- Update state
- Redirect ke home

## LocalStorage Keys

- `token` - JWT token dari server
- `user` - User data (JSON string)

## Cara Menggunakan di Komponen Lain

```javascript
import { useAuth } from "../context/AuthContext";

function MyComponent() {
  const { user, token, isAuthenticated, logout } = useAuth();
  
  if (!isAuthenticated) {
    return <div>Silakan login</div>;
  }

  return <div>Hello {user.name}</div>;
}
```

## API Integration

Backend harus provide 3 endpoints:

```
POST /api/auth/register
Body: { name, email, password }
Response: { token, user }

POST /api/auth/login
Body: { email, password }
Response: { token, user }

GET /api/auth/me
Headers: Authorization: Bearer <token>
Response: { user }
```

## Testing

1. Start aplikasi: `npm start`
2. Buka `http://localhost:3000`
3. Click "Register" untuk daftar user baru
4. Atau click "Login" untuk login
5. Setelah login, products link akan muncul
6. Click "Logout" untuk logout

## Notes

- Token disimpan di localStorage (client-side)
- Untuk production, pertimbangkan menggunakan httpOnly cookies
- Tambahkan token ke header otomatis di ProductClient jika diperlukan
- Bisa tambah refresh token logic untuk security yang lebih baik
