<script setup>
import { ref } from 'vue'
import BoardList from './components/BoardList.vue'
import BoardWrite from './components/BoardWrite.vue'

// 현재 화면 상태 list: 게시글 목록, write: 게시글 작성
const currentView = ref('list') // 'list' or 'write'
const postsList = ref([])

const handlePostSaved = () => {
  currentView.value = 'list'
  // todo: 게시글 목록 새로고침 함수 실행
}
</script>

<template>
  <div class="app-container">
      <header>
        <h1>게시판</h1>
      </header>

      <div v-if="currentView === 'list'" class="list-view">
        <button @click="currentView = 'write'" class="btn-write">글 작성</button>
        <BoardList :posts="postsList" />
      </div>

      <BoardWrite
        v-if="currentView === 'write'"
        @saved="handlePostSaved"
        @cancel="currentView = 'list'"
      />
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
