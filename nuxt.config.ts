// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  devServer: {
    port: 3002
  },
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@vueuse/nuxt',
    'nuxt-auth-utils'
  ],
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      meta: [
        { name: 'description', content: 'Oghenetejiri Ejevuvor: Specialized Data Analyst with a rigorous foundation in Mathematics and Statistics. Neutralizing operational ambiguity through stochastic modeling and deterministic SQL optimization.' },
        { name: 'author', content: 'Oghenetejiri Ejevuvor' },
        { name: 'keywords', content: 'Data Analyst, Mathematics, Statistics, SQL, Python, Machine Learning, Stochastic Modeling, Data Science Portfolio' },
        
        // Open Graph / Facebook
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'OGHENETEJIRI EJEVUVOR // TACTICAL ARCHIVE' },
        { property: 'og:description', content: 'High-precision data analysis and statistical modeling archive.' },
        { property: 'og:image', content: 'https://og-image-url-placeholder.com/og.png' }, // Change this to real URL after deploy
        
        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'OGHENETEJIRI EJEVUVOR // TACTICAL ARCHIVE' },
        { name: 'twitter:description', content: 'Data is the blueprint. Technical portfolio of Oghenetejiri Ejevuvor.' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },
  runtimeConfig: {
    public: {
      apiBase: '/api',
      cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME,
      cloudinaryUploadPreset: process.env.CLOUDINARY_UPLOAD_PRESET
    }
  }
})
