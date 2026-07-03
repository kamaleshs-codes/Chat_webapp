import axios from "axios";

// One central axios instance so we don't repeat the base URL everywhere.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// This interceptor runs before EVERY request made with this instance.
// It automatically attaches the JWT (if we have one) to the Authorization
// header, so we never have to manually add it in every single API call.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
