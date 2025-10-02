import { defineConfig } from 'vitepress'
import { Config } from '../config'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: Config.siteName,
  head: [['link', { rel: 'icon', href: Config.logoSrc }]],
  description: Config.description,
  themeConfig: {
    logo: Config.logoSrc,
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Examples', link: '/markdown-examples' }
    ],

    sidebar: [
      {
        text: 'Examples',
        items: [
          { text: 'Markdown Examples', link: '/markdown-examples' },
          { text: 'Runtime API Examples', link: '/api-examples' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
