<script setup>
import { RouterView, RouterLink, useRouter } from "vue-router";
import { useAuthStore } from "./store/auth";

const authStore = useAuthStore();
const router = useRouter();

const handleLogout = () => {
  authStore.logout();
  router.push({ name: "home" });
};
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
    <div class="container">
      <RouterLink class="navbar-brand" to="/">📝 BlogApp</RouterLink>
      <div class="d-flex gap-2">
        <RouterLink class="btn btn-outline-light btn-sm" to="/">All Posts</RouterLink>

        <template v-if="authStore.isLoggedIn">
          <RouterLink class="btn btn-outline-light btn-sm" to="/posts/new">New Post</RouterLink>
          <span class="text-light small align-self-center me-2">
            {{ authStore.user?.username }}
            <span v-if="authStore.isAdmin" class="badge bg-warning text-dark ms-1">Admin</span>
          </span>
          <button class="btn btn-outline-danger btn-sm" @click="handleLogout">Logout</button>
        </template>

        <template v-else>
          <RouterLink class="btn btn-outline-light btn-sm" to="/login">Login</RouterLink>
          <RouterLink class="btn btn-light btn-sm" to="/register">Register</RouterLink>
        </template>
      </div>
    </div>
  </nav>

  <main class="container pb-5">
    <RouterView />
  </main>
</template>
