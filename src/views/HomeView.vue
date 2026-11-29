<script setup lang="ts">
import DeveloperCard from '../components/DeveloperCard.vue'
import DimaAvatar from './images/4.jpg'
import SvetaAvatar from './images/5.jpg'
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
        :avatar=DimaAvatar
      />
      <DeveloperCard
        name="Матюхина Светлана"
        role="Team member"
        short-description="Поработала с дизайном сайта и создала карточку с информацией о себе"
        to="/sveta"
        :avatar=SvetaAvatar
        />

      <!-- Студенты добавляют свои карточки ниже -->
    </div>
  </main>
</template>