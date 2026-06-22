import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://blogappserver-09q5.onrender.com",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT token to every outgoing request, if present
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auto-logout on 401/403 (expired or invalid token)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      // Token invalid/expired — let the calling code decide what to do,
      // but clear stale credentials so the UI doesn't think we're logged in.
      if (error.response.status === 401) {
        localStorage.removeItem("token");
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;