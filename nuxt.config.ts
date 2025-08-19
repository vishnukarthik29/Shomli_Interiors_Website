// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite"
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/content',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/ui',
    '@nuxtjs/google-fonts'
  ],
  pages: true,
  css: ["@/assets/main.css"],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  googleFonts: {
    families: {
      Poppins: [300, 400, 500, 600, 700],
      'Playfair Display': [400,500,600,700,800],
      'Libre Bodoni': [400,500,600,700],
      "Nunito Sans": [200,300, 400, 500, 600, 700],
      "Yrsa": [300,400, 500, 600, 700],
      "Cormorant Garamond": [300, 400, 500, 600, 700],
      
    },
    display: 'swap',
    preload: true
  }
  
})