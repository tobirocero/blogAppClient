<script setup>
import { onMounted, ref, computed } from "vue";
import { useRouter } from "vue-router";
import { usePostStore } from "../store/posts";
import { useAuthStore } from "../store/auth";

const props = defineProps({
  id: { type: String, required: true },
});

const router = useRouter();
const postStore = usePostStore();
const authStore = useAuthStore();

const newComment = ref("");
const submittingComment = ref(false);
const actionError = ref("");

onMounted(() => {
  postStore.fetchPostById(props.id);
});

const post = computed(() => postStore.currentPost);

const isAuthor = computed(() => {
  return post.value && authStore.user && post.value.author === authStore.user.id;
});

// FEATURE: Admin allowed to delete any posts.
const canDelete = computed(() => isAuthor.value || authStore.isAdmin);

const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleString();
};

const handleDeletePost = async () => {
  if (!confirm("Are you sure you want to delete this post?")) return;
  actionError.value = "";
  try {
    await postStore.deletePost(props.id);
    router.push({ name: "home" });
  } catch (error) {
    actionError.value = error.response?.data?.message || "Failed to delete post.";
  }
};

const handleAddComment = async () => {
  if (!newComment.value.trim()) return;
  submittingComment.value = true;
  actionError.value = "";
  try {
    await postStore.addComment(props.id, newComment.value.trim());
    newComment.value = "";
  } catch (error) {
    actionError.value = error.response?.data?.message || "Failed to add comment.";
  } finally {
    submittingComment.value = false;
  }
};

const canDeleteComment = (comment) => {
  return authStore.isAdmin || (authStore.user && comment.userId === authStore.user.id);
};

const handleDeleteComment = async (commentId) => {
  if (!confirm("Delete this comment?")) return;
  try {
    await postStore.deleteComment(props.id, commentId);
  } catch (error) {
    actionError.value = error.response?.data?.message || "Failed to delete comment.";
  }
};
</script>

<template>
  <div>
    <div v-if="postStore.loading" class="text-center py-5">
      <div class="spinner-border" role="status"></div>
    </div>

    <div v-else-if="postStore.error" class="alert alert-danger">
      {{ postStore.error }}
    </div>

    <div v-else-if="post">
      <div class="d-flex justify-content-between align-items-start mb-2">
        <h2>{{ post.title }}</h2>
        <div class="d-flex gap-2">
          <RouterLink
            v-if="isAuthor"
            :to="{ name: 'edit-post', params: { id: post._id } }"
            class="btn btn-outline-secondary btn-sm"
          >
            Edit
          </RouterLink>
          <button v-if="canDelete" class="btn btn-outline-danger btn-sm" @click="handleDeletePost">
            Delete
          </button>
        </div>
      </div>

      <p class="text-muted small">
        By {{ post.authorUsername }} · {{ formatDate(post.createdAt) }}
      </p>

      <p class="mt-3" style="white-space: pre-line">{{ post.content }}</p>

      <div v-if="actionError" class="alert alert-danger mt-3">{{ actionError }}</div>

      <hr class="my-4" />

      <h4>Comments ({{ post.comments?.length || 0 }})</h4>

      <form v-if="authStore.isLoggedIn" class="mb-4" @submit.prevent="handleAddComment">
        <div class="input-group">
          <input
            v-model="newComment"
            type="text"
            class="form-control"
            placeholder="Add a comment..."
            :disabled="submittingComment"
          />
          <button class="btn btn-primary" type="submit" :disabled="submittingComment">
            Post
          </button>
        </div>
      </form>
      <p v-else class="text-muted">
        <RouterLink to="/login">Log in</RouterLink> to leave a comment.
      </p>

      <div v-if="!post.comments || post.comments.length === 0" class="text-muted">
        No comments yet.
      </div>

      <ul class="list-unstyled">
        <li v-for="comment in post.comments" :key="comment._id" class="comment-item mb-3">
          <div class="d-flex justify-content-between">
            <strong class="small">{{ comment.userUsername }}</strong>
            <button
              v-if="canDeleteComment(comment)"
              class="btn btn-link btn-sm text-danger p-0"
              @click="handleDeleteComment(comment._id)"
            >
              Delete
            </button>
          </div>
          <p class="mb-0">{{ comment.comment }}</p>
          <span class="text-muted" style="font-size: 0.75rem">{{ formatDate(comment.createdAt) }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>
