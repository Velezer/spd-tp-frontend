import axios from "axios";

const AuthClient = {
  axiosInstance: axios.create({
    baseURL: `${process.env.REACT_APP_API_BASE_URL}/auth`,
    headers: { "Content-Type": "application/json" }
  }),

  register(name, email, password) {
    return this.axiosInstance.post("/register", {
      name,
      email,
      password
    });
  },

  login(email, password) {
    return this.axiosInstance.post("/login", {
      email,
      password
    });
  },

  getMe(token) {
    return this.axiosInstance.get("/me", {
      headers: { Authorization: `Bearer ${token}` }
    });
  },

  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  saveToken(token) {
    localStorage.setItem("token", token);
  },

  getToken() {
    return localStorage.getItem("token");
  },

  saveUser(user) {
    localStorage.setItem("user", JSON.stringify(user));
  },

  getUser() {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated() {
    return !!this.getToken();
  }
};

export default AuthClient;
