<script setup>
  import { ref, onMounted } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import axios from 'axios';

  const post = ref({});
  const route = useRoute();
  const router = useRouter();

  const fetchPost = async () => {
    try {
      const postId = route.params.postId;
      const res = await axios.get(`http://localhost:8080/api/posts/${postId}`);
      post.value = res.data;
    } catch (error) {
      console.error('게시글을 불러오는 중 오류가 발생했습니다.', error);
    }
  }

  const goEdit = () => {
    const postId = route.params.postId;
    router.push(`/posts/edit/${postId}`);
  }

  const formatDate = (dateTime) => {
    if(!dateTime) return '';
    return dateTime.split('T')[0];
  }

  onMounted(() => {
    fetchPost();
  })
</script>

<template>
  <div class="board-one">
    <h2>{{ post.title }}</h2>
    <span>작성자 : {{ post.author }}</span>
    <span>   작성일 : {{formatDate( post.createdAt) }}</span>
    <span>   수정일 : {{formatDate( post.updatedAt) }}</span>
    <p>{{ post.content }}</p>
  </div>
  <button @click="goEdit">수정</button>
  <button @click="deletePost">삭제</button>
  <button @click="router.push('/')">목록</button>
</template>
