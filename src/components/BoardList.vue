<script setup>
  import { ref, onMounted } from 'vue';
  import axios from 'axios';

  const posts = ref([])

  const fetchPosts = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/posts/list');
      posts.value = res.data;
    } catch (error) {
      console.error('게시글을 불러오는 중 오류가 발생했습니다!', error);
    }
  }

  onMounted(() => {
    fetchPosts();
  })
</script>

<template>
  <div class="board-list">
    <h2>게시글 목록</h2>
    <table>
      <thead>
        <tr>
          <th>번호</th>
          <th>제목</th>
          <th>작성자</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="post in posts" :key="post.id">
          <td>{{ post.id }}</td>
          <td>{{ post.title }}</td>
          <td>{{ post.author }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 1em;
  }
  th, td {
    border-bottom: 1px solid #ddd;
    padding: 10px;
    text-align: left;
  }
  th {
    background-color: #f4f4f4;
    color: #333;
  }
</style>
