<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { Notyf } from "notyf";
import { useAuthStore } from "../store/auth";

const notyf = new Notyf({ duration: 3000, position: { x: "right", y: "top" } });
const authStore = useAuthStore();
const router = useRouter();

const email = ref("");
const password = ref("");
const loading = ref(false);

const handleSubmit = async () => {
  loading.value = true;
  try {
    await authStore.login(email.value, password.value);
    notyf.success("Logged in successfully!");
    router.push({ name: "home" });
  } catch (error) {
    notyf.error(error.response?.data?.message || "Login failed.");
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="row justify-content-center">
    <div class="col-md-5">
      <h2 class="mb-4">Login</h2>
      <form @submit.prevent="handleSubmit">
        <div class="mb-3">
          <label class="form-label">Email</label>
          <input v-model="email" type="email" class="form-control" required />
        </div>
        <div class="mb-3">
          <label class="form-label">Password</label>
          <input v-model="password" type="password" class="form-control" required />
        </div>
        <button type="submit" class="btn btn-primary w-100" :disabled="loading">
          {{ loading ? "Logging in..." : "Login" }}
        </button>
      </form>
      <p class="mt-3 text-center">
        No account? <RouterLink to="/register">Register here</RouterLink>
      </p>
    </div>
  </div>
</template>
