import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:5000/api",
  withCredentials: true,
  timeout: 10000, // 🔥 prevents hanging requests
});

// 🟢 REQUEST INTERCEPTOR
api.interceptors.request.use(
  (req) => {
    try {
      const token = localStorage.getItem("token");

      if (token) {
        req.headers.Authorization = `Bearer ${token}`;
      }
    } catch (err) {
      console.error("Request interceptor error:", err);
    }

    return req;
  },
  (error) => Promise.reject(error)
);

// 🔴 RESPONSE INTERCEPTOR (VERY IMPORTANT)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // ⭐ DO NOT logout on network errors
    if (!error.response) {
      console.warn("Network/Server unavailable");
      return Promise.reject(error);
    }

    // 🔐 Only act on real auth failure
    if (error.response.status === 401) {
      console.warn("Unauthorized — token may be invalid");

      // optional: auto logout
      // localStorage.removeItem("token");
      // localStorage.removeItem("user");
      // window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;
