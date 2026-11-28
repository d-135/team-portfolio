<template>
  <div class="profile">
    <router-link to="/" class="back">← На главную</router-link>

    <header class="header">
      <h1>Лазуренко Дмитрий</h1>
      <p class="role">Tech Lead</p>
    </header>

    <section class="block">
      <h2>Обо мне</h2>
      <p>Отвечаю за каркас проекта, настройку CI/CD, GitHub Pages и проверку Pull Request.
        Еще 2 года назад я получил очивку Dead God в игре The Binding of Isaac Rebirth. </p>
    </section>

    <section class="block">
      <h2>Навыки и проекты</h2>
      <ul>
        <li>Умею создавать кубик в Blender</li>
        <li>Умею спать, сидеть, дышать и есть, а также знаю ответ на пример 2+2*2</li>
        <li>Git, GitHub Actions, CI/CD</li>
      </ul>
    </section>

    <section class="block">
      <h2>Контакты / увлечения</h2>
      <p>GitHub: @d-135 | Telegram: @Dimalazu</p>
    </section>
  </div>
</template>

<style scoped>
.profile {
  max-width: 800px;
  margin: 40px auto;
  padding: 0 20px;
}
.back {
  display: inline-block;
  margin-bottom: 24px;
  color: #2563eb;
  text-decoration: none;
  font-weight: 500;
}
.header {
  background: #ffffff;
  padding: 24px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  margin-bottom: 20px;
}
.role {
  color: #64748b;
  margin-top: 4px;
}
.block {
  background: #ffffff;
  padding: 24px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  margin-bottom: 16px;
}
.block h2 {
  font-size: 18px;
  margin-bottom: 12px;
}
.block ul {
  padding-left: 20px;
}
</style>
