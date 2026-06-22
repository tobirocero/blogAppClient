import { createApp } from "vue";
import { createPinia } from "pinia";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "notyf/notyf.min.css";

import "./assets/main.css";

import App from "./App.vue";
import router from "./router";
import { useAuthStore } from "./store/auth";

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);

// Hydrate auth state (decode any token already in localStorage)
const authStore = useAuthStore();
authStore.initFromStorage();

app.mount("#app");
