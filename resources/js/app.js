console.log('APP.JS IS LOADED');
import './bootstrap';

import Alpine from 'alpinejs';
window.Alpine = Alpine;
Alpine.start();

// Vue setup
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

// Mount Vue only if element exists
document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('app')

    if (el) {
        console.log('VUE MOUNT ELEMENT FOUND (AFTER DOM READY)');
        createApp(App).use(router).mount('#app');
    } else {
        console.log('VUE MOUNT ELEMENT STILL NOT FOUND');
    }
});