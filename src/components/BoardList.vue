<script setup>
  import { ref, onMounted } from 'vue';
  import { useRouter } from 'vue-router';
  import axios from 'axios';

  const posts = ref([])
  const router = useRouter();

  const fetchPosts = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/posts/list');
      posts.value = res.data;
    } catch (error) {
      console.error('게시글을 불러오는 중 오류가 발생했습니다!', error);
    }
  }

  const goDetail = (id) => {
    router.push(`/posts/${id}`);
  }

  onMounted(() => {
    fetchPosts();
  })
</script>

<template>
  <div class="board-list">
    <h2>게시글 목록</h2>
    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th>번호</th>
            <th>제목</th>
            <th>작성자</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="post in posts" :key="post.id"
            @click="goDetail(post.id)"
            class="post-link"
          >
            <td>{{ post.id }}</td>
            <td>{{ post.title }}</td>
            <td>{{ post.author }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <button @click="router.push('/posts/write')">글 작성</button>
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
  .post-link {
    color: #ffffff;
    text-decoration: none;
  }
  .post-link:hover {
    text-decoration: underline;
    cursor: pointer;
  }

  .table-container {
    max-height: 400px;
    overflow-y: auto;
  }

  .board-list button {
    margin-top: 15px;
    cursor: pointer;
  }
</style>
