import { defineStore } from "pinia";
import apiClient from "../api/axios";

function decodeToken(token) {
  try {
    const payload = token.split(".")[1];
    const decoded = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
    return decoded;
  } catch {
    return null;
  }
}

export const useAuthStore = defineStore("auth", {
  state: () => ({
    token: localStorage.getItem("token") || null,
    user: null,
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    isAdmin: (state) => !!state.user?.isAdmin,
  },

  actions: {
    initFromStorage() {
      if (this.token) {
        this.user = decodeToken(this.token);
      }
    },

    async register(email, username, password) {
      await apiClient.post("/users/register", { email, username, password });
    },

    async login(email, password) {
      const { data } = await apiClient.post("/users/login", { email, password });
      this.token = data.accessToken;
      localStorage.setItem("token", data.accessToken);
      this.user = decodeToken(data.accessToken);
    },

    logout() {
      this.token = null;
      this.user = null;
      localStorage.removeItem("token");
    },
  },
});
