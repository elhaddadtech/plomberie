import { createApp } from 'vue'
import { vReveal } from './directives/reveal'
import './style.css'
import App from './App.vue'

createApp(App).directive('reveal', vReveal).mount('#app')