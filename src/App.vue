<script setup lang="ts">
// Здесь можно подключать роутер, если используется
import { RouterView } from 'vue-router'
</script>

<template>
  <!-- Основной контейнер -->
  <div id="app">
    <!-- Роутер вставит нужную страницу сюда -->
    <RouterView />
  </div>
</template>

<style scoped>
#app {
  /* Убираем внутренние отступы, чтобы страницы "прилипали" к краям */
  min-height: 100vh;
  width: 100%;
}
</style>
