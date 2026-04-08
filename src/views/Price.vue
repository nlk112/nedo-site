<template>
  <div class="price-page">
    <div class="container">
      <h1>Расчёт стоимости</h1>
      <p class="subtitle">Выберите параметры вашего проекта — цена обновится автоматически</p>

      <!-- ДВУХКОЛОНОЧНАЯ СЕТКА -->
      <div class="layout-grid">
        <!-- ЛЕВАЯ КОЛОНКА: Параметры (скроллится) -->
        <div class="main-form">
          <!-- 4. Контактные данные -->
          <section class="section">
            <h2>Контактные данные</h2>
            <div class="grid">
              <div class="field">
                <label>ФИО *</label>
                <input
                  v-model="customerName"
                  type="text"
                  placeholder="Иванов Иван Иванович"
                  class="input"
                  required
                />
              </div>
              <div class="field">
                <label>Телефон *</label>
                <input
                  v-model="customerPhone"
                  type="tel"
                  placeholder="+7 (999) 999-99-99"
                  class="input"
                  required
                />
              </div>
            </div>
          </section>

          <!-- 1. Тип продукта -->
          <section class="section">
            <h2>Тип изделия</h2>
            <div class="product-tabs">
              <button
                v-for="type in productTypes"
                :key="type.value"
                class="tab-btn"
                :class="{ active: selectedProduct === type.value }"
                @click="selectedProduct = type.value"
              >
                {{ type.label }}
              </button>
            </div>
          </section>

          <!-- 2. Параметры печати -->
          <section class="section">
            <h2>Параметры печати</h2>
            <div class="grid">
              <div class="field">
                <label>Количество экземпляров</label>
                <select v-model="quantity" class="select">
                  <option :value="1">1 шт.</option>
                  <option :value="5">5 шт.</option>
                  <option :value="10">10 шт.</option>
                  <option :value="25">25 шт.</option>
                  <option :value="50">50 шт.</option>
                  <option :value="100">100 шт.</option>
                </select>
              </div>

              <div class="field">
                <label>Тип бумаги</label>
                <select v-model="paperType" class="select">
                  <option value="matte">Матовая (135 г/м²)</option>
                  <option value="glossy">Глянцевая (170 г/м²)</option>
                  <option value="premium">Премиум мелованная (250 г/м²)</option>
                </select>
              </div>

              <div class="field">
                <label>Количество страниц</label>
                <input
                  v-model.number="pages"
                  type="number"
                  min="4"
                  max="100"
                  step="4"
                  class="input"
                />
              </div>

              <div class="field">
                <label>Обложка</label>
                <div class="radio-group">
                  <label><input type="radio" v-model="cover" value="soft" /> Мягкая</label>
                  <label><input type="radio" v-model="cover" value="hard" /> Твёрдая</label>
                </div>
              </div>

              <div class="field">
                <label>Переплёт</label>
                <div class="radio-group">
                  <label><input type="radio" v-model="binding" value="saddle" /> Клеевой</label>
                  <label><input type="radio" v-model="binding" value="spiral" /> Спираль</label>
                </div>
              </div>
            </div>
          </section>

          <!-- 3. Дизайн -->
          <section class="section">
            <h2>Дизайн</h2>
            <div class="design-choice">
              <div
                class="choice-card"
                :class="{ active: designMode === 'studio' }"
                @click="designMode = 'studio'"
              >
                <h3>Дизайн от нас</h3>
                <p>Наши эксперты создадут уникальный макет под вашу идею</p>
                <div v-if="designMode === 'studio'" class="upload-area">
                  <input
                    type="file"
                    @change="onFileUpload"
                    accept=".pdf,.jpg,.png"
                    class="file-input"
                  />
                  <p>Загрузите примеры или фото вдохновения (необязательно)</p>
                  <textarea
                    v-model="designNotes"
                    placeholder="Опишите свою задумку..."
                    rows="3"
                    class="notes-input"
                  ></textarea>
                  <p class="hint">💡 После заказа с вами свяжется эксперт</p>
                </div>
              </div>

              <div
                class="choice-card"
                :class="{ active: designMode === 'own' }"
                @click="designMode = 'own'"
              >
                <h3>Свой дизайн</h3>
                <p>Загрузите готовый макет или используйте конструктор</p>
                <div v-if="designMode === 'own'" class="own-design">
                  <p>Ваши дизайны (пока нет):</p>
                  <div class="design-list"><div class="design-item">— Пусто —</div></div>
                  <button class="btn-secondary" @click="openConstructor">
                    Создать свой дизайн
                  </button>
                  <p class="hint">⚠️ Конструктор в разработке</p>
                </div>
              </div>
            </div>
          </section>

          <!-- 5. Доставка -->
          <section class="section">
            <h2>Доставка</h2>

            <div class="delivery-toggle">
              <label class="checkbox-label">
                <input type="checkbox" v-model="needDelivery" />
                <span class="checkbox-custom"></span>
                <span class="checkbox-text">
                  Требуется доставка
                  <span class="delivery-price">+500 ₽</span>
                </span>
              </label>
            </div>

            <div v-if="needDelivery" class="delivery-form">
              <div class="field">
                <label>Адрес доставки *</label>
                <input
                  v-model="deliveryAddress"
                  type="text"
                  placeholder="Город, улица, дом, квартира"
                  class="input"
                />
              </div>

              <!-- Карта (заглушка для Яндекс.Карт или Google Maps) -->
              <div class="map-container">
                <div class="map-placeholder">
                  <p>📍 Здесь будет интерактивная карта</p>
                  <p class="map-hint">
                    Для подключения карты добавьте API ключ Яндекс.Карт или Google Maps
                  </p>
                </div>
                <!-- Когда добавите реальную карту, замените div выше на:
      <div ref="mapContainer" class="map"></div>
      -->
              </div>

              <div class="delivery-info">
                <p><strong>Стоимость доставки:</strong> 500 ₽</p>
                <p class="hint">Курьерская доставка по городу в течение 3-5 рабочих дней</p>
              </div>
            </div>

            <div v-else class="pickup-info">
              <p>📦 Самовывоз из нашей студии (бесплатно)</p>
              <p class="hint">Адрес: г. Москва, ул. Примерная, д. 123</p>
            </div>
          </section>
        </div>

        <!-- ПРАВАЯ КОЛОНКА: Цена + Промокод (липкая) -->
        <aside class="sticky-sidebar">
          <div class="price-card">
            <h2>Итого</h2>

            <!-- Расчёт цены -->
            <div class="price-summary">
              <div class="price-row">
                <span>Базовая стоимость</span>
                <span>{{ formatPrice(basePrice) }} ₽</span>
              </div>
              <div class="price-row">
                <span>Скидка (10%)</span>
                <span class="negative">−{{ formatPrice(discount) }} ₽</span>
              </div>
              <div v-if="promoDiscount > 0" class="price-row">
                <span>Промокод «{{ promoCode || '—' }}»</span>
                <span class="negative">−{{ formatPrice(promoDiscount) }} ₽</span>
              </div>
              <div class="price-row total">
                <span>К оплате</span>
                <span class="big">{{ formatPrice(finalPrice) }} ₽</span>
              </div>
            </div>

            <!-- Промокод (в том же блоке, над кнопкой) -->
            <div class="promo-inline">
              <input
                v-model="promoCode"
                type="text"
                placeholder="Промокод"
                class="promo-input-small"
              />
              <button class="btn-tiny" @click="applyPromo">OK</button>
              <div class="discount-tag">🔥 −10% на первый заказ</div>
            </div>

            <!-- Кнопка оформления -->
            <button class="btn-primary" @click="submitOrder">Оформить заказ</button>
            <p class="note">Заказ подтверждается после связи с экспертом</p>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// === ТИПЫ (объявляем ВНУТРИ <script>, НО ДО ref) ===
type PaperType = 'matte' | 'glossy' | 'premium'
type CoverType = 'soft' | 'hard'
type BindingType = 'saddle' | 'perfect' | 'spiral'

// === Данные ===
const productTypes = [
  { value: 'magazine', label: 'Журнал' },
  { value: 'card', label: 'Открытка' },
  { value: 'album', label: 'Фотоальбом' },
  { value: 'custom', label: 'Индивидуальное издание' },
]

const selectedProduct = ref('magazine')
const quantity = ref(1)
const pages = ref(16)
const paperType = ref<PaperType>('matte') // ✅ Теперь PaperType известен
const cover = ref<CoverType>('soft') // ✅
const binding = ref<BindingType>('saddle') // ✅
const designMode = ref<'studio' | 'own'>('studio')
const designNotes = ref('')
const promoCode = ref('')
const promoDiscount = ref(0)
const customerName = ref('')
const customerPhone = ref('')
const needDelivery = ref(false)
const deliveryAddress = ref('')
const deliveryCost = 500

// === Расчёт цены ===
const basePrice = computed(() => {
  const base = 350
  const pageFactor = Math.max(1, pages.value / 16) * 0.8

  const paperFactor: Record<PaperType, number> = {
    matte: 1,
    glossy: 1.3,
    premium: 1.8,
  }

  const coverFactor: Record<CoverType, number> = {
    soft: 1,
    hard: 1.5,
  }

  const bindingFactor: Record<BindingType, number> = {
    saddle: 1,
    perfect: 1.2,
    spiral: 1.1,
  }

  let price =
    base *
    quantity.value *
    pageFactor *
    paperFactor[paperType.value] * // ✅ Без ошибки — тип проверен
    coverFactor[cover.value] *
    bindingFactor[binding.value]

  return Math.max(350, Math.round(price))
})

const discount = computed(() => basePrice.value * 0.1) // 10%
const delivery = needDelivery.value ? deliveryCost : 0
const finalPrice = computed(() => {
  const delivery = needDelivery.value ? deliveryCost : 0
  return Math.max(0, basePrice.value - discount.value - promoDiscount.value + delivery)
})

// --- Промокод ---
const applyPromo = () => {
  if (promoCode.value.toUpperCase() === 'FIRST10') {
    promoDiscount.value = discount.value
  } else {
    promoDiscount.value = 0
    alert('Промокод не найден. Действует скидка 10% на первый заказ.')
  }
}

// --- Форматирование цены ---
const formatPrice = (value: number) => {
  return value.toLocaleString('ru-RU')
}

// --- Действия ---
const onFileUpload = (e: Event) => {
  const input = e.target as HTMLInputElement
  if (input.files && input.files[0]) {
    console.log('Файл загружен:', input.files[0].name)
    // Здесь можно добавить upload в будущем
  }
}

const openConstructor = () => {
  alert('Конструктор дизайна скоро будет доступен!')
}

const formatPhone = (value: string) => {
  // Простая маска +7 (XXX) XXX-XX-XX
  const cleaned = value.replace(/\D/g, '')
  if (cleaned.length === 0) return ''

  if (cleaned[0] === '7' || cleaned[0] === '8') {
    if (cleaned.length === 1) return '+7'
    if (cleaned.length <= 4) return `+7 (${cleaned.slice(1)}`
    if (cleaned.length <= 7) return `+7 (${cleaned.slice(1, 4)}) ${cleaned.slice(4)}`
    if (cleaned.length <= 9)
      return `+7 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`
    return `+7 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7, 9)}-${cleaned.slice(9, 11)}`
  }

  return value
}

const submitOrder = () => {
  // Проверка обязательных полей
  if (!customerName.value.trim()) {
    alert('Пожалуйста, введите ФИО')
    return
  }

  if (!customerPhone.value.trim()) {
    alert('Пожалуйста, введите телефон')
    return
  }

  if (needDelivery.value && !deliveryAddress.value.trim()) {
    alert('Пожалуйста, введите адрес доставки')
    return
  }

  // Формирование заказа
  const orderInfo = `
Заказ создан!

Клиент: ${customerName.value}
Телефон: ${customerPhone.value}
${needDelivery.value ? `Доставка: ${deliveryAddress.value} (+500 ₽)` : 'Самовывоз'}

Итого: ${formatPrice(finalPrice.value)} ₽

С вами свяжется дизайнер для подтверждения.
  `

  alert(orderInfo)
  // Здесь можно добавить отправку на сервер
}
</script>

<style scoped>
/* ===============================
   БАЗОВЫЕ СТИЛИ СТРАНИЦЫ
   =============================== */
.price-page {
  background: #fdfbf7;
  padding: 40px 0;
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

h1 {
  font-size: 2.8rem;
  color: #2c2c2c;
  text-align: center;
  margin-bottom: 12px;
}

.subtitle {
  color: #555;
  text-align: center;
  max-width: 600px;
  margin: 0 auto 40px;
  line-height: 1.6;
}

/* ===============================
   ДВУХКОЛОНОЧНАЯ СЕТКА
   =============================== */
.layout-grid {
  display: flex;
  gap: 40px;
  align-items: flex-start;
}

.main-form {
  flex: 1;
  min-width: 0;
}

/* ===============================
   ЛИПКАЯ ПРАВАЯ КОЛОНКА
   =============================== */
.sticky-sidebar {
  position: sticky;
  top: 24px;
  width: 380px;
  flex-shrink: 0;
}

/* ===============================
   КАРТОЧКА ЦЕНЫ (ПРАВАЯ ПАНЕЛЬ)
   =============================== */
.price-card {
  background: white;
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
  position: relative;
}

.price-card h2 {
  margin: 0 0 20px;
  font-size: 1.4rem;
  color: #2c2c2c;
  padding-bottom: 12px;
  border-bottom: 1px solid #eee;
}

/* Расчёт цены внутри карточки */
.price-summary {
  background: #fdfbf7;
  padding: 20px;
  border-radius: 12px;
}

.price-row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 1.05rem;
}

.price-row.total {
  font-size: 1.5rem;
  font-weight: 700;
  margin-top: 12px;
  padding-top: 16px;
  border-top: 2px solid #8b4513;
}

.negative {
  color: #d32f2f;
}

.big {
  color: #8b4513;
}

/* ===============================
   ПРОМОКОД ВНУТРИ КАРТОЧКИ ЦЕНЫ
   =============================== */
.promo-inline {
  margin: 24px 0;
  padding: 16px;
  background: #fff8f0;
  border-radius: 10px;
  border: 1px dashed #ffe8d1;
}

.promo-input-small {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 10px;
  font-size: 0.95rem;
  font-family: inherit;
}

.btn-tiny {
  width: 100%;
  padding: 10px;
  background: #8b4513;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-tiny:hover {
  background: #6a350f;
}

.discount-tag {
  text-align: center;
  font-size: 0.85rem;
  color: #8b4513;
  margin-top: 10px;
  font-weight: 500;
}

/* ===============================
   КНОПКА ОФОРМЛЕНИЯ
   =============================== */
.btn-primary {
  width: 100%;
  padding: 14px;
  background: #8b4513;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 1.05rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-primary:hover {
  background: #6a350f;
}

.note {
  text-align: center;
  font-size: 0.85rem;
  color: #777;
  margin-top: 12px;
}

/* ===============================
   ОБЩИЕ СТИЛИ СЕКЦИЙ (для левой колонки)
   =============================== */
.section {
  background: white;
  border-radius: 12px;
  padding: 28px;
  margin-bottom: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
}

.section h2 {
  font-size: 1.5rem;
  color: #2c2c2c;
  margin-bottom: 20px;
  padding-bottom: 8px;
  border-bottom: 1px solid #eee;
}

/* Табы продуктов */
.product-tabs {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.tab-btn {
  padding: 10px 20px;
  background: #f8f5f0;
  border: 1px solid #ddd;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;
}

.tab-btn.active {
  background: #8b4513;
  color: white;
  border-color: #6a350f;
}

/* Грид параметров */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}

.field label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
}

.select,
.input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-family: inherit;
  font-size: 1rem;
}

.radio-group {
  display: flex;
  gap: 16px;
}

.radio-group label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

/* Выбор дизайна */
.design-choice {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.choice-card {
  border: 2px dashed #eee;
  border-radius: 12px;
  padding: 24px;
  cursor: pointer;
  transition: all 0.3s;
  background: #fbfbfb;
}

.choice-card:hover {
  border-color: #8b4513;
  background: #fff9f0;
}

.choice-card.active {
  border-color: #8b4513;
  background: #fff9f0;
  box-shadow: 0 4px 12px rgba(139, 69, 19, 0.1);
}

.choice-card h3 {
  margin-top: 0;
  color: #2c2c2c;
  font-size: 1.3rem;
}

.choice-card p {
  color: #666;
  margin: 8px 0 16px;
  font-size: 0.95rem;
}

.upload-area,
.own-design {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px dashed #eee;
}

.file-input {
  display: block;
  margin: 8px 0;
}

.notes-input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  resize: vertical;
  font-family: inherit;
}

.design-list {
  background: #f8f5f0;
  padding: 16px;
  border-radius: 8px;
  margin: 12px 0;
}

.design-item {
  color: #777;
  font-style: italic;
}

.btn-secondary {
  background: transparent;
  border: 2px solid #8b4513;
  color: #8b4513;
  padding: 8px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
}

.btn-secondary:hover {
  background: #8b4513;
  color: white;
}

.hint {
  font-size: 0.85rem;
  color: #777;
  margin-top: 12px;
  font-style: italic;
}

/* ===============================
   АДАПТИВНОСТЬ
   =============================== */
@media (max-width: 1024px) {
  .layout-grid {
    flex-direction: column;
  }

  .sticky-sidebar {
    position: static;
    width: 100%;
  }

  .price-card {
    order: -1; /* Цена сверху на мобильных */
  }
}

@media (max-width: 768px) {
  .design-choice {
    grid-template-columns: 1fr;
  }

  .grid {
    grid-template-columns: 1fr;
  }

  h1 {
    font-size: 2.2rem;
  }
}

/* ===============================
   КОНТАКТНЫЕ ДАННЫЕ
   =============================== */
.field input:required:invalid {
  border-color: #ffcdd2;
}

.field input:valid {
  border-color: #c8e6c9;
}

/* ===============================
   ДОСТАВКА
   =============================== */
.delivery-toggle {
  margin-bottom: 20px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  padding: 16px;
  background: #fff8f0;
  border-radius: 10px;
  border: 2px solid #ffe8d1;
  transition: all 0.3s;
}

.checkbox-label:hover {
  background: #fff3e0;
}

.checkbox-custom {
  width: 22px;
  height: 22px;
  border: 2px solid #8b4513;
  border-radius: 6px;
  position: relative;
  flex-shrink: 0;
}

input[type='checkbox'] {
  display: none;
}

input[type='checkbox']:checked + .checkbox-custom {
  background: #8b4513;
}

input[type='checkbox']:checked + .checkbox-custom::after {
  content: '✓';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-weight: bold;
  font-size: 14px;
}

.checkbox-text {
  font-weight: 600;
  color: #2c2c2c;
  font-size: 1.05rem;
}

.delivery-price {
  color: #8b4513;
  margin-left: 8px;
  font-weight: 700;
}

/* Форма доставки */
.delivery-form {
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Карта */
.map-container {
  margin: 20px 0;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid #eee;
}

.map-placeholder {
  background: linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%);
  padding: 60px 20px;
  text-align: center;
  color: #777;
}

.map-placeholder p {
  margin: 8px 0;
}

.map-hint {
  font-size: 0.85rem;
  color: #999;
}

/* Если будете использовать реальную карту */
.map {
  height: 300px;
  width: 100%;
}

.delivery-info {
  background: #f8f5f0;
  padding: 16px;
  border-radius: 10px;
  margin-top: 16px;
}

.delivery-info p {
  margin: 4px 0;
}

/* Самовывоз */
.pickup-info {
  background: #e8f5e9;
  padding: 20px;
  border-radius: 10px;
  border-left: 4px solid #4caf50;
}

.pickup-info p {
  margin: 4px 0;
  color: #2c2c2c;
}

/* Адаптивность */
@media (max-width: 768px) {
  .checkbox-label {
    flex-wrap: wrap;
  }

  .checkbox-text {
    flex: 1;
  }
}
</style>
