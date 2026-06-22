<script setup>
import { ref, onMounted, watch } from "vue";
import { useRouter } from "vue-router";
import { Notyf } from "notyf";
import { usePostStore } from "../store/posts";

const props = defineProps({
  id: { type: String, required: true },
});

const notyf = new Notyf({ duration: 3000, position: { x: "right", y: "top" } });
const postStore = usePostStore();
const router = useRouter();

const title = ref("");
const content = ref("");
const loading = ref(false);

onMounted(async () => {
  await postStore.fetchPostById(props.id);
  if (postStore.currentPost) {
    title.value = postStore.currentPost.title;
    content.value = postStore.currentPost.content;
  }
});

const handleSubmit = async () => {
  loading.value = true;
  try {
    await postStore.updatePost(props.id, title.value, content.value);
    notyf.success("Post updated!");
    router.push({ name: "post-detail", params: { id: props.id } });
  } catch (error) {
    notyf.error(error.response?.data?.message || "Failed to update post.");
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="row justify-content-center">
    <div class="col-md-8">
      <h2 class="mb-4">Edit Post</h2>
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
          {{ loading ? "Saving..." : "Save Changes" }}
        </button>
      </form>
    </div>
  </div>
</template>
