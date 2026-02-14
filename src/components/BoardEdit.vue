<script setup>
  import { ref, onMounted } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import axios from 'axios';

  const route = useRoute();
  const router = useRouter();
  const postId = route.params.postId;

  const post = ref({
    title: '',
    author: '',
    content: ''
  });

  const fetchPost = async () => {
    const res = await axios.get(`http://localhost:8080/api/posts/${postId}`);
    post.value = res.data;
  };

  const updatePost = async () => {
    const res = await axios.put(`http://localhost:8080/api/posts/edit/${postId}`, {
      title: post.value.title,
      author: post.value.author,
      content: post.value.content
    });
    router.push(`/posts/${postId}`);
  };

  onMounted(() => {
    fetchPost();
  });
</script>

<template>
  <div class="edit-post">
    <h2>게시글 수정</h2>
    <div class="form-group">
      <div class="allinput-area">
        <div class="input-area">
          제목: <input v-model="post.title" placeholder="제목을 입력하세요." />
          작성자: <input v-model="post.author" placeholder="작성자" readonly class="readonly-input"/>
        </div>
        <div class="textarea-area">
          <textarea v-model="post.content" placeholder="내용을 입력하세요."></textarea>
        </div>
      </div>
    </div>
    <div class="buttons">
      <button @click="updatePost" class="btn-save">수정 완료</button>
      <button @click="router.push(`/posts/${postId}`)" class="btn-cancel">취소</button>
    </div>
  </div>
</template>

<style scoped>
.readonly-input {
  cursor: not-allowed;
}

.allinput-area {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.input-area {
  display: flex;
  gap: 10px;
}
</style>
