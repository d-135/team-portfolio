<template>
  <div class="profile">
    <router-link to="/" class="back">← На главную</router-link>

    <header class="header">
      <h1>Светлана Матюхина</h1>
      <p class="role">Team member / Frontend Developer</p>
    </header>

    <section class="block">
      <h2>Моя роль в данном проекте</h2>
      <p>Отвечаю за создание карточки с информацией о себе</p>
    </section>

    <section class="block">
      <h2>Обо мне</h2>
      <ul>
        <p>Я Света, но больше людей меня знают по моему никнейму - shoooosha.
        Я диджитал художник - у меня есть свой телеграм канал и другие странички в разных соцсетях. 
        Я подрабатываю тем, что продаю свои рисунки другим людям.
        Также я очень люблю читать книги, шить одежду и играть в компик.
        Я больше люблю инди-игры, мои любимые: Stardew Walley и Project Zomboid. А вот крупныеи AAA проекты я терпеть не могу.
        </p>
      </ul>
    </section>

        <section class="block">
      <h2>Навыки и работы</h2>
      <ul> 
        <p>Мои навыки:</p>
        <li>Рисование на бумаге, холстах и гарфическом планшете</li>
        <li>Шитье вручную и на швейной машине</li>
        <li>Обслуживание и использование 3д-принтеров разных моделей</li>
        <li>Работа в Photoshop, Krita, PaintToolSai2 и других графических редакторах</li>
        <li>Замена дверных ручек и замков</li>
        <li>Оказание первой помощи</li>
        <br>
        <p>Мои работы:</p>
        <img src="./images/1.jpg" alt="Фото" style="max-width: 500px; width: 100%; height: auto;">
        <img src="./images/2.jpg" alt="Фото" style="max-width: 500px; width: 100%; height: auto;">
        <img src="./images/3.jpg" alt="Фото" style="max-width: 500px; width: 100%; height: auto;">
      </ul>
    </section>

    <section class="block">
      <h2>Моя любимая музыка</h2>
      <ul>
        <p>Я очень люблю слушать музыку!!!</p>
        <p>Мои любимые жанры: Industrial, Industrial-rock, Synth-pop, Synth-punk, Alternative-Metal, Indie-Rock</p>
        <br>
        <p>Из своих любимых исполнителей я могу выделить:</p>
        <li>Mindless Self Indulgence</li>
        <li>And One</li>
        <li>Korn</li>
        <li>Slipknot</li>
        <li>Ashbury Heights</li>
        <li>Mother Mother</li>
        </ul>
    </section>

    <section class="block">
      <h2>Контакты</h2>
      <ul>
      <li>GitHub: Svetlana-Matyhina</li>
      <li>Telegram: @Sho0oosha</li>
      <li>Telegram канал с моими рисунками: @ShooooshaAndEstetika</li>
      </ul>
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
