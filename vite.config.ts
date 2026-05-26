
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'RA₿₿ITHOLE',
        short_name: 'RA₿₿ITHOLE',
        description: 'RA₿₿ITHOLE Restaurant Zamboanga',
        theme_color: '#3A0D54',
        background_color: '#3A0D54',
        display: 'standalone',
        icons: [
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ]
})