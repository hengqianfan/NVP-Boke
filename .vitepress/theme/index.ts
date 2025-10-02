// https://vitepress.dev/guide/custom-theme
import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './style.css'
import xhome from './components/home/index.vue'
import myLayout from './layout.vue'





export default {
  extends: DefaultTheme,
  // Layout: () => {
  //   return h(DefaultTheme.Layout, null, {
  //     // https://vitepress.dev/guide/extending-default-theme#layout-slots
  //   })
  // },
  Layout: myLayout,
  enhanceApp({ app, router, siteData }) {
    app.component('xhome', xhome)
    // ...
  }
} satisfies Theme
