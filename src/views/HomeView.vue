<script setup>
import { onMounted } from "vue";
import { RouterLink } from "vue-router";
import { usePostStore } from "../store/posts";

const postStore = usePostStore();

onMounted(() => {
  postStore.fetchAllPosts();
});

const excerpt = (text, length = 150) => {
  if (!text) return "";
  return text.length > length ? text.slice(0, length) + "…" : text;
};

const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};
</script>

<template>
  <div>
    <h2 class="mb-4">All Posts</h2>

    <div v-if="postStore.loading" class="text-center py-5">
      <div class="spinner-border" role="status"></div>
    </div>

    <div v-else-if="postStore.error" class="alert alert-danger">
      {{ postStore.error }}
    </div>

    <div v-else-if="postStore.posts.length === 0" class="alert alert-secondary">
      No posts yet. Be the first to create one!
    </div>

    <div v-else class="row g-3">
      <div v-for="post in postStore.posts" :key="post._id" class="col-md-6">
        <RouterLink :to="{ name: 'post-detail', params: { id: post._id } }" class="text-decoration-none">
          <div class="card post-card h-100">
            <div class="card-body">
              <h5 class="card-title text-dark">{{ post.title }}</h5>
              <p class="card-text text-muted">{{ excerpt(post.content) }}</p>
            </div>
            <div class="card-footer bg-white text-muted small d-flex justify-content-between">
              <span>{{ post.authorUsername }}</span>
              <span>{{ formatDate(post.createdAt) }}</span>
            </div>
          </div>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
