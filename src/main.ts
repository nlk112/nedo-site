import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// Импортируем глобальные стили
import './assets/main.css'

// Подключаем шрифт Inter через CSS (если не хочешь использовать CDN в index.html)
// import '@fontsource/inter/latin.css' // если устанавливаешь через npm

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
