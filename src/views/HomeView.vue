<script setup lang="ts">
import DeveloperCard from '../components/DeveloperCard.vue'
</script>

<template>
  <main class="container">
    <h1>Команда разработки</h1>
    <div class="grid">
      <DeveloperCard
        name="Лазуренко Дмитрий"
        role="Tech Lead"
        short-description="Настроил репозиторий, CI/CD и базовую архитектуру проекта."
        to="/dima"
      />
      <DeveloperCard
        name="Матюхина Светлана"
        role="Team member"
        short-description="Создала карточку с информацией о себе"
        to="/sveta"/>

      <!-- Студенты добавляют свои карточки ниже -->
    </div>
  </main>
</template>

<style scoped>
.container {
  max-width: 1100px;
  margin: 40px auto;
  padding: 0 20px;
}
h1 {
  text-align: center;
  margin-bottom: 32px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
}
</style>
