<script setup>
import { ref } from 'vue'
import BoardList from './components/BoardList.vue'

const postsList = ref([
  { id: 1, title: '첫 번째 게시글', author: '관리자' },
  { id: 2, title: '두 번째 게시글', author: '코딩초보' },
  { id: 3, title: '세 번째 게시글', author: '개발자' }
])
</script>

<template>
  <div class="app-container">
      <header>
        <h1>게시판</h1>
      </header>

      <main>
        <BoardList :posts="postsList" />
      </main>
  </div>
</template>

<style scoped>
.app-container {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}
header {
  text-align: center;
  margin-bottom: 40px;
}
</style>
