<template>
  <div class="not-found">
    <h1>404</h1>
    <p>Страница не найдена</p>
    <router-link to="/" class="not-found__link">
      Вернуться на главную
    </router-link>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">
.not-found {
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  
  h1 {
    font-size: 120px;
    margin: 0;
    color: $color-primary;
  }
  
  p {
    font-size: 24px;
    color: $color-text-light;
    margin-bottom: 24px;
  }
  
  &__link {
    padding: 12px 24px;
    background-color: $color-primary;
    color: $color-text;
    text-decoration: none;
    border-radius: 24px;
    transition: 0.2s;
    
    &:hover {
      background-color: $color-secondary;
    }
  }
}
</style>