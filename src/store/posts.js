import { defineStore } from "pinia";
import apiClient from "../api/axios";

export const usePostStore = defineStore("posts", {
  state: () => ({
    posts: [],
    currentPost: null,
    loading: false,
    error: null,
  }),

  actions: {
    // FEATURE: All users must be able to view all available posts.
    async fetchAllPosts() {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await apiClient.get("/posts");
        this.posts = data.posts;
      } catch (error) {
        this.error = error.response?.data?.message || "Failed to load posts.";
      } finally {
        this.loading = false;
      }
    },

    // FEATURE: All users must be able to view a single post.
    async fetchPostById(id) {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await apiClient.get(`/posts/${id}`);
        this.currentPost = data.post;
      } catch (error) {
        this.error = error.response?.data?.message || "Failed to load post.";
      } finally {
        this.loading = false;
      }
    },

    async createPost(title, content) {
      const { data } = await apiClient.post("/posts", { title, content });
      return data.post;
    },

    async updatePost(id, title, content) {
      const { data } = await apiClient.put(`/posts/${id}`, { title, content });
      return data.post;
    },

    // FEATURE: Admin allowed to delete any posts.
    async deletePost(id) {
      await apiClient.delete(`/posts/${id}`);
      this.posts = this.posts.filter((p) => p._id !== id);
    },

    async addComment(postId, comment) {
      const { data } = await apiClient.post(`/posts/${postId}/comments`, { comment });
      this.currentPost = data.post;
    },

    async deleteComment(postId, commentId) {
      const { data } = await apiClient.delete(`/posts/${postId}/comments/${commentId}`);
      this.currentPost = data.post;
    },
  },
});
