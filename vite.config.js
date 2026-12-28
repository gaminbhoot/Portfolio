import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "script-defer",
      manifest: {
        name: "Jay Joshi",
        short_name: "Jay Joshi",
        description: "Jay Joshi - Frontend Developer & Designer.",
        theme_color: "#050816",
        background_color: "#050816",
        display: "standalone",
      },
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        maximumFileSizeToCacheInBytes: 10000000,
        globPatterns: ["**/*.{js,css,html,ico,svg,woff2}"],
        globIgnores: ["**/Jay_Signature.svg", "nexus/**"],
        navigateFallbackDenylist: [/^\/nexus(?:\/|$)/, /^\/(?:[^/?]+\/)*[^/?]+\.[^/?]+(?:\?|$)/],
        runtimeCaching: [
          {
            urlPattern: /\.(?:png|jpe?g|gif|svg|webp)$/i,
            handler: "CacheFirst",
            options: {
              cacheName: "portfolio-images",
              expiration: {
                maxEntries: 60,
                maxAgeSeconds: 30 * 24 * 60 * 60,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
    }),
  ],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  server: {
    port: 5173,
    open: true,
  },

  build: {
    minify: 'esbuild',
    cssMinify: true,
    target: 'esnext',
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-router-dom"],
          "vendor-framer": ["framer-motion"],
          "vendor-lucide": ["lucide-react"],
        },
      },
    },
  },
});