const isPreview = ['deploy-preview', 'branch-deploy'].includes(process.env.CONTEXT || '')
const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://fundamentalsofswe.com'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: process.env.NODE_ENV === 'development' },

  modules: ['@nuxtjs/tailwindcss', '@nuxt/fonts', '@pinia/nuxt', '@nuxt/image', '@nuxtjs/sitemap', '@nuxt/content'],

  runtimeConfig: {
    public: {
      siteUrl,
      shareOrigin: isPreview && process.env.DEPLOY_PRIME_URL || siteUrl,
      countEvents: process.env.CONTEXT === 'production'
    },
    transistorApiKey: process.env.TRANSISTOR_API_KEY,
    transistorShowId: process.env.TRANSISTOR_SHOW_ID,
  },

  fonts: {
    families: [
      { name: 'Inter', provider: 'google' },
      { name: 'Cabinet Grotesk', provider: 'fontshare' },
      { name: 'Satoshi', provider: 'fontshare' }
    ],
    defaults: {
      weights: [400, 500, 700, 800],
      // Avoid blocking Vite on remote font metrics during local development.
      fallbacks: process.env.NODE_ENV === 'development' ? [] : {
        'sans-serif': ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Arial']
      }
    }
  },

  tailwindcss: {
    cssPath: '~~/themes/pressworks/theme.css',
    configPath: 'tailwind.config.js'
  },

  app: {
    head: {
      bodyAttrs: { id: 'top' },
      // Set the palette before the first paint. ThemeSwitch handles subsequent changes.
      script: [{
        innerHTML: `try{if(localStorage.getItem('fose:theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}`
      }],
      title: 'FOSE - Book, Podcast & More',
      meta: [
        { name: 'description', content: 'Explore our book, podcast episodes, and meet the authors behind the content.' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { charset: 'utf-8' }
      ],
      link: [
        { rel: 'icon', sizes: '16x16 32x32 48x48 64x64', href: '/favicon.ico?v=4' },
        { rel: 'icon', type: 'image/svg+xml', sizes: 'any', href: '/favicon.svg?v=4' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }
      ],
      htmlAttrs: {
        lang: 'en',
        style: 'scroll-behavior: smooth;'
      }
    }
  },

  image: {
    formats: ['webp', 'avif', 'jpeg', 'jpg', 'png'],
    quality: 85,
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536
    }
  },

  nitro: {
    // Bundle the CommonJS sanitizer with its ESM parser for Netlify Functions.
    externals: { inline: ['sanitize-html', 'htmlparser2'] },
    experimental: { wasm: true },
    serverAssets: [
      { baseName: 'editions', dir: '../public/images/editions', pattern: '*.jpg' },
      { baseName: 'cover', dir: '../public/images', pattern: 'fose_cover_final.jpg' },
      { baseName: 'cards', dir: '../node_modules/@expo-google-fonts/lora/700Bold', pattern: '*.ttf' }
    ],
    compressPublicAssets: !process.env.NETLIFY && { gzip: true, brotli: false },
    minify: true,
    routeRules: {
      '/**': {
        headers: {
          ...(isPreview ? { 'X-Robots-Tag': 'noindex, nofollow' } : {}),
          'X-Frame-Options': 'SAMEORIGIN',
          'X-Content-Type-Options': 'nosniff',
          'X-XSS-Protection': '1; mode=block',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
          'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
          'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
        }
      },
      // 301 redirects for old episode URLs (update slugs after verifying with Transistor)
      '/podcast/1': { redirect: { to: '/podcast/hello-fundamentals', statusCode: 301 } },
      '/podcast/hello-fundamentals-of-swe': { redirect: { to: '/podcast/hello-fundamentals', statusCode: 301 } },
      '/podcast/2': { redirect: { to: '/podcast/avoiding-burnout', statusCode: 301 } },
      '/podcast/3': { redirect: { to: '/podcast/will-ai-replace-software-developers', statusCode: 301 } },
      // Cache static assets for 1 year
      '/images/**': {
        headers: {
          'Cache-Control': 'public, max-age=31536000, immutable'
        }
      },
      '/_nuxt/**': {
        headers: {
          'Cache-Control': 'public, max-age=31536000, immutable'
        }
      }
    }
  },

  sourcemap: {
    server: false,
    client: false
  },

  site: {
    url: siteUrl,
    name: 'Fundamentals of Software Engineering'
  },

  sitemap: {
    // The default Content source also lists unpublished posts and unlisted solo talks.
    excludeAppSources: ['@nuxt/content@v3:urls'],
    sources: ['/api/__sitemap__/content', '/api/__sitemap__/episodes']
  }
})
