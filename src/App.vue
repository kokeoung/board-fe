<template>
  <div class="app-container">
      <header>
        <h1>게시판</h1>
      </header>

      <router-view />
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
