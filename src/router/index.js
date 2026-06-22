import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../store/auth";

import HomeView from "../views/HomeView.vue";
import PostDetailView from "../views/PostDetailView.vue";
import LoginView from "../views/LoginView.vue";
import RegisterView from "../views/RegisterView.vue";
import CreatePostView from "../views/CreatePostView.vue";
import EditPostView from "../views/EditPostView.vue";
import NotFoundView from "../views/NotFoundView.vue";

const routes = [
  { path: "/", name: "home", component: HomeView },
  { path: "/posts/:id", name: "post-detail", component: PostDetailView, props: true },
  { path: "/login", name: "login", component: LoginView },
  { path: "/register", name: "register", component: RegisterView },
  {
    path: "/posts/new",
    name: "create-post",
    component: CreatePostView,
    meta: { requiresAuth: true },
  },
  {
    path: "/posts/:id/edit",
    name: "edit-post",
    component: EditPostView,
    props: true,
    meta: { requiresAuth: true },
  },
  { path: "/:pathMatch(.*)*", name: "not-found", component: NotFoundView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    next({ name: "login" });
  } else {
    next();
  }
});

export default router;
