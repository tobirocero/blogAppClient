<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { Notyf } from "notyf";
import { useAuthStore } from "../store/auth";

const notyf = new Notyf({ duration: 3000, position: { x: "right", y: "top" } });
const authStore = useAuthStore();
const router = useRouter();

const email = ref("");
const username = ref("");
const password = ref("");
const confirmPassword = ref("");
const loading = ref(false);

const handleSubmit = async () => {
  if (username.value.trim().length < 3) {
    notyf.error("Username must be at least 3 characters long.");
    return;
  }

  if (password.value !== confirmPassword.value) {
    notyf.error("Passwords do not match.");
    return;
  }

  loading.value = true;
  try {
    await authStore.register(email.value, username.value, password.value);
    notyf.success("Registration successful! Please log in.");
    router.push({ name: "login" });
  } catch (error) {
    notyf.error(error.response?.data?.message || "Registration failed.");
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="row justify-content-center">
    <div class="col-md-5">
      <h2 class="mb-4">Register</h2>
      <form @submit.prevent="handleSubmit">
        <div class="mb-3">
          <label class="form-label">Email</label>
          <input v-model="email" type="email" class="form-control" required />
        </div>
        <div class="mb-3">
          <label class="form-label">Username</label>
          <input v-model="username" type="text" class="form-control" minlength="3" required />
        </div>
        <div class="mb-3">
          <label class="form-label">Password</label>
          <input v-model="password" type="password" class="form-control" minlength="8" required />
        </div>
        <div class="mb-3">
          <label class="form-label">Confirm Password</label>
          <input v-model="confirmPassword" type="password" class="form-control" minlength="8" required />
        </div>
        <button type="submit" class="btn btn-primary w-100" :disabled="loading">
          {{ loading ? "Registering..." : "Register" }}
        </button>
      </form>
      <p class="mt-3 text-center">
        Already have an account? <RouterLink to="/login">Login here</RouterLink>
      </p>
    </div>
  </div>
</template>
