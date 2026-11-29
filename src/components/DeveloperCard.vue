<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  name: string
  role: string
  shortDescription: string
  to: string
  avatar?: string
}>()

const initials = computed(() =>
  props.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
)
</script>

<template>
  <router-link :to="to" class="card">
    <img v-if="avatar" :src="avatar" :alt="name" class="avatar" />
    <div v-else class="avatar placeholder">{{ initials }}</div>
    <h3 class="name">{{ name }}</h3>
    <p class="role">{{ role }}</p>
    <p class="desc">{{ shortDescription }}</p>
    <span class="more">Подробнее →</span>
  </router-link>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  background: #ffffff;
  padding: 24px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  text-decoration: none;
  color: inherit;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.08);
}
.avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 16px;
}
.placeholder {
  background: #2e8b57;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 20px;
}
.name {
  font-size: 20px;
  margin-bottom: 4px;
}
.role {
  color: #64748b;
  font-size: 14px;
  margin-bottom: 12px;
}
.desc {
  flex-grow: 1;
  font-size: 15px;
  color: #334155;
  margin-bottom: 16px;
}
.more {
  color: #2e8b57;
  font-weight: 600;
  font-size: 14px;
}
</style>
