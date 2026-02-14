import { createRouter, createWebHistory } from 'vue-router';

import BoardList from '../components/BoardList.vue';
import BoardOne from '../components/BoardOne.vue';
import BoardWrite from '../components/BoardWrite.vue';
import BoardEdit from "../components/BoardEdit.vue";

const routes = [
  {
    path: '/',
    name: 'BoardList',
    component: BoardList,
  },
  {
    path: '/posts/:postId',
    name: 'BoardOne',
    component: BoardOne
  },
  {
    path: '/posts/write',
    name: 'BoardWrite',
    component: BoardWrite
  },
  {
    path: '/posts/edit/:postId',
    name: 'BoardEdit',
    component: BoardEdit
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router;
