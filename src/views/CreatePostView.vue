<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { Notyf } from "notyf";
import { usePostStore } from "../store/posts";

const notyf = new Notyf({ duration: 3000, position: { x: "right", y: "top" } });
const postStore = usePostStore();
const router = useRouter();

const title = ref("");
const content = ref("");
const loading = ref(false);

const handleSubmit = async () => {
  loading.value = true;
  try {
    const post = await postStore.createPost(title.value, content.value);
    notyf.success("Post created!");
    router.push({ name: "post-detail", params: { id: post._id } });
  } catch (error) {
    notyf.error(error.response?.data?.message || "Failed to create post.");
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="row justify-content-center">
    <div class="col-md-8">
      <h2 class="mb-4">New Post</h2>
      <form @submit.prevent="handleSubmit">
        <div class="mb-3">
          <label class="form-label">Title</label>
          <input v-model="title" type="text" class="form-control" required />
        </div>
        <div class="mb-3">
          <label class="form-label">Content</label>
          <textarea v-model="content" class="form-control" rows="8" required></textarea>
        </div>
        <button type="submit" class="btn btn-primary" :disabled="loading">
          {{ loading ? "Publishing..." : "Publish Post" }}
        </button>
      </form>
    </div>
  </div>
</template>
