import { createApp } from 'vue'
import App from './App.vue'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import { router } from './router'
const vuetify = createVuetify({ components, directives, theme:{ defaultTheme:'altDark', themes:{ altDark:{ dark:true, colors:{ primary:'#16a34a', secondary:'#f59e0b', background:'#0b1220', surface:'#0f172a' } } } }, icons:{ defaultSet:'mdi', aliases, sets:{ mdi } } })
createApp(App).use(vuetify).use(router).mount('#app')