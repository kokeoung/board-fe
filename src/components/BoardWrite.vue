<script setup>
  import { ref } from 'vue';
  import axios from 'axios';
  // 부모에게 saved, cancel 이벤트를 전달할 emit 함수 정의
  const emit = defineEmits(['saved', 'cancel']);
  // 게시글 데이터 초기값 설정
  const post = ref({
    title: '',
    author: '',
    content: ''
  })
  // 게시글 제출 함수
  const submitPost = async () => {
    try {
      await axios.post('http://localhost:8080/api/posts/write', post.value);
      alert('게시글 저장 성공!');
      emit('saved'); // 부모에게 저장 성공 알림
    } catch (error) {
      console.error('게시글 저장 실패: ', error);
      alert('저장 중 오류가 발생했습니다.');
    }
  }
</script>

<template>
  <div class="write-container">
    <h2>게시글 작성</h2>
    <div class="form-group">
      <input v-model="post.title" placeholder="제목을 입력하세요." />
      <input v-model="post.author" placeholder="작성자" />
      <input v-model="post.content" placeholder="내용을 입력하세요." />
    </div>
    <div class="buttons">
      <button @click="submitPost" class="btn-save">저장</button>
      <button @click="$emit('cancel')" class="btn-cancel">취소</button>
    </div>
  </div>
</template>

<style scoped>
  .write-container {
    padding: 20px;
    border: 1px solid #ddd;
    border-radius: 8px;
  }
</style>


