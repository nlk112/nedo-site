<template>
  <div class="home">
    <!-- Фон -->
    <div class="bg"></div>

    <!-- Декоративные карточки -->
    <div class="decor-cards">
      <!-- Левая колонка: 3×2 = 6 карточек -->
      <div
        v-for="item in leftCards"
        :key="item.id"
        class="card"
        :style="{
          '--x': `${item.x}%`,
          '--y': `${item.y}%`,
          '--w': `${item.width}vw`,
          '--delay': `${item.delay}s`,
          '--duration': `${item.duration}s`,
          '--rotate': `${item.rotate}deg`,
          '--opacity': item.opacity,
        }"
      >
        <img :src="getImage(item.id)" alt="Пример работы" class="card-img" loading="lazy" />
      </div>

      <!-- Правая колонка: 3×2 = 6 карточек -->
      <div
        v-for="item in rightCards"
        :key="item.id"
        class="card"
        :style="{
          '--x': item.x + '%',
          '--y': item.y + '%',
          '--w': item.width + 'vw',
          '--delay': item.delay + 's',
          '--duration': item.duration + 's',
          '--rotate': item.rotate + 'deg',
          '--opacity': item.opacity,
        }"
      >
        <img :src="getImage(item.id)" alt="Пример работы" class="card-img" loading="lazy" />
      </div>

      <!-- Нижняя строка: 3 большие карточки -->
      <div
        v-for="item in bottomCards"
        :key="item.id"
        class="card card-bottom"
        :style="{
          '--x': `${item.x}%`,
          '--y': `${item.y}%`,
          '--w': `${item.width}vw`,
          '--h': `${item.height}vh`,
          '--delay': `${item.delay}s`,
          '--duration': `${item.duration}s`,
          '--rotate': `${item.rotate}deg`,
          '--opacity': item.opacity,
        }"
      >
        <img :src="getImage(item.id)" alt="Пример работы" class="card-img" loading="lazy" />
      </div>
    </div>

    <!-- Центральный блок -->
    <div class="hero-card">
      <h1>Мы — <span class="highlight">MyStoryBook Studio</span></h1>
      <p class="subtitle">
        Начинающая студия дизайна и печати, но уже с десятками завершённых проектов: журналов,
        открыток, коллекционных карточек и индивидуальных изданий.
      </p>

      <div class="stats">
        <div class="stat-item">
          <div class="stat-number">50+</div>
          <div class="stat-label">проектов</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">98%</div>
          <div class="stat-label">удовлетворённость клиентов</div>
        </div>
      </div>

      <p class="cta">
        Готовы создать что-то уникальное?
        <router-link to="/price" class="btn-design">
          Создать свой дизайн
          <span class="btn-fill"></span>
        </router-link>
      </p>
    </div>

    <!-- Копирайт -->
    <footer class="footer">
      © {{ new Date().getFullYear() }} MyStoryBook Studio. Все права защищены.
    </footer>
  </div>
</template>

<script setup lang="ts">
const imageMap = import.meta.glob('@/assets/portfolio/*.{jpg,png,webp}', { eager: true, as: 'url' })

const getImage = (id: string) => {
  for (const ext of ['.jpg', '.png', '.webp']) {
    const path = `/src/assets/portfolio/${id}${ext}`
    if (imageMap[path]) return imageMap[path]
  }
  return 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0covL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCAxMDAgODAiPjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iODAiIGZpbGw9IiNlOGUzZDkiLz48L3N2Zz4='
}

// Левая колонка: 3 строки × 2 столбца → x: 5–15%, y: 20–60%
const leftCards = Array.from({ length: 6 }, (_, i) => {
  const row = Math.floor(i / 2) // 0, 0, 1, 1, 2, 2
  const col = i % 2 // 0, 1, 0, 1, 0, 1
  const id = `L${row + 1}.${col + 1}`

  return {
    id,
    x: 6 + col * 10, // 5%, 15%
    y: 7 + row * 20, // 20%, 35%, 50%
    width: 9, // ~14–15vw
    delay: (row + col) * 0.4,
    duration: 11 + row * col * 1.5,
    rotate: (row - col) * 2,
    opacity: 1,
  }
})

// Правая колонка: x: 80–90%, y: 20–60%
const rightCards = Array.from({ length: 6 }, (_, i) => {
  const row = Math.floor(i / 2)
  const col = i % 2
  const id = `R${row + 1}.${col + 1}`

  return {
    id,
    x: 74 + col * 10, // 80%, 90%
    y: 7 + row * 20, // 20%, 35%, 50%
    width: 9, // ~14–15vw

    delay: (row + col) * 0.5,
    duration: 12 + row * col * 1.3,
    rotate: (col - row) * 1.5,
    opacity: 1,
  }
})

// Нижняя строка: 3 большие карточки — по 30% ширины, y ≈ 75%
const bottomCards = [
  {
    id: 'B1',
    x: 10,
    y: 70,
    width: 20,
    height: 25,
    delay: 0.8,
    duration: 14,
    rotate: -1,
    opacity: 1,
  },
  {
    id: 'B2',
    x: 40,
    y: 70,
    width: 20,
    height: 25,
    delay: 1.2,
    duration: 16,
    rotate: 0,
    opacity: 1,
  },
  {
    id: 'B3',
    x: 70,
    y: 70,
    width: 20,
    height: 25,
    delay: 1.6,
    duration: 15,
    rotate: 1,
    opacity: 1,
  },
]
</script>

<style scoped>
.home {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  font-family: 'Inter', system-ui, sans-serif;
  background: #f8f5f0;
  color: #2c2c2c;
}

.bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #fdfbf7, #f8f5f0);
  z-index: -2;
}

.decor-cards {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
}

.card {
  position: absolute;
  width: var(--w);
  /* УБРАЛИ aspect-ratio здесь */
  top: var(--y);
  left: var(--x);
  opacity: var(--opacity);
  animation: float var(--duration) ease-in-out infinite;
  animation-delay: var(--delay);
  transform-origin: center;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
}

/* Левые и правые карточки — КВАДРАТНЫЕ */
.card:not(.card-bottom) {
  aspect-ratio: 1 / 1;
}

.card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Удаляем .card-number — он больше не нужен */
.card-number {
  display: none;
}

.card-bottom {
  width: var(--w); /* ← используем переданную ширину */
  height: var(--h); /* ← теперь используем переданную высоту */
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1);
}

.card-number {
  white-space: nowrap;
  text-shadow: 0 1px 2px rgba(255, 255, 255, 0.9);
}

@keyframes float {
  0%,
  100% {
    transform: translate(0, 0) rotate(var(--rotate));
  }
  25% {
    transform: translate(-20px, -15px) rotate(calc(var(--rotate) + 2deg));
  }
  50% {
    transform: translate(-40px, 10px) rotate(calc(var(--rotate) - 1deg));
  }
  75% {
    transform: translate(-10px, 20px) rotate(calc(var(--rotate) + 1deg));
  }
}

.hero-card {
  position: relative;
  max-width: 720px;
  margin: 0 auto;
  padding: 120px 24px 160px;
  text-align: center;
  z-index: 10;
}

.hero-card h1 {
  font-size: 2.8rem;
  font-weight: 700;
  margin-bottom: 24px;
  line-height: 1.1;
}

.highlight {
  background: linear-gradient(120deg, #b8860b, #8b4513);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-weight: 800;
}

.subtitle {
  font-size: 1.1rem;
  color: #555;
  max-width: 600px;
  margin: 0 auto 36px;
  line-height: 1.6;
}

.stats {
  display: flex;
  justify-content: center;
  gap: 48px;
  margin-bottom: 40px;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 2.4rem;
  font-weight: 700;
  color: #8b4513;
}

.stat-label {
  font-size: 0.95rem;
  color: #666;
  margin-top: 6px;
}

.cta {
  font-size: 1.1rem;
  color: #444;
}

.link {
  color: #8b4513;
  text-decoration: none;
  font-weight: 600;
  position: relative;
}

.link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: #8b4513;
  transition: width 0.3s ease;
}

.link:hover::after {
  width: 100%;
}

.footer {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  text-align: center;
  padding: 1vh;
  font-size: 0.9rem;
  color: #777;
  backdrop-filter: blur(4px);
  z-index: 5;
}

.cta {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
}

.btn-design {
  position: relative;
  padding: 12px 28px;
  font-weight: 600;
  font-size: 1.05rem;
  color: #ffffff;
  text-decoration: none;
  border: 2px solid #8b4513;
  border-radius: 8px;
  background: #8b4513;
  overflow: hidden;
  transition: color 0.3s ease;
}

.btn-design:hover {
  color: #fff;
}

.btn-fill {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: #8b4513;
  transition: left 0.5s ease;
  z-index: -1;
}

.btn-design:hover .btn-fill {
  left: 0;
}
</style>
