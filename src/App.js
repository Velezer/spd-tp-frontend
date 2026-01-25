import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Home from "./page/Home";
import ProductList from "./page/ProductList";
import ProductCreate from "./page/ProductCreate";
import ProductEdit from "./page/ProductEdit";
import ProductDetail from "./page/ProductDetail";
import Login from "./page/Login";
import Register from "./page/Register";
import "./styles.css";
import { useEffect } from "react";
import LogRocket from "logrocket";


function AppContent() {
  const { isAuthenticated, user, logout } = useAuth();

  useEffect(() => {
    if (isAuthenticated && user) {
      LogRocket.identify(user.email, {
        email: user.email,
      });
    }
  }, [isAuthenticated, user]);

  return (
    <BrowserRouter>
      <nav className="navbar">
        <div className="navbar-left">
          <Link to="/">Home</Link>
          {isAuthenticated && <Link to="/products">Products</Link>}
        </div>
        <div className="navbar-right">
          {isAuthenticated ? (
            <>
              <span className="navbar-user">Welcome, {user?.name}</span>
              <button className="btn-logout" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />

        {isAuthenticated ? (
          <>
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/create" element={<ProductCreate />} />
            <Route path="/products/edit/:id" element={<ProductEdit />} />
            <Route path="/products/:id" element={<ProductDetail />} />
          </>
        ) : (
          <Route path="/products*" element={<Navigate to="/login" replace />} />
        )}

        <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} />
        <Route path="/register" element={isAuthenticated ? <Navigate to="/" replace /> : <Register />} />
      </Routes>
    </BrowserRouter>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
