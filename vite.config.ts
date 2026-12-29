import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'
import mdx from '@mdx-js/rollup'
import remarkGfm from 'remark-gfm'
import remarkFrontmatter from 'remark-frontmatter'
import { contentCounts } from './scripts/lib/content.mjs'
// import rehypeShiki from 'rehype-shiki' // TODO: Fix type declarations
// import { shiki } from 'shiki' // TODO: Use shiki for syntax highlighting

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  define: contentCounts(),
  plugins: [
    react(),
    imagetools({
      defaultDirectives: (url) => {
        if (url.searchParams.has('webp')) {
          return new URLSearchParams({
            format: 'webp',
            quality: '80',
          })
        }
        if (url.searchParams.has('avif')) {
          return new URLSearchParams({
            format: 'avif',
            quality: '80',
          })
        }
        return new URLSearchParams()
      },
    }),
    mdx({
      remarkPlugins: [remarkGfm, remarkFrontmatter],
      // TODO: Re-enable rehypeShiki when type declarations are fixed
      // rehypePlugins: [
      //   [
      //     rehypeShiki,
      //     {
      //       themes: {
      //         light: 'github-light',
      //         dark: 'github-dark',
      //       },
      //       transformers: [
      //         {
      //           name: 'copy-to-clipboard',
      //           code(node: any) {
      //             node.properties['data-copy'] = 'true'
      //           },
      //         },
      //       ],
      //     },
      //   ],
      // ],
    }),
  ],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
        // Keep Neura SSE streams unbuffered through the Vite proxy
        configure: (proxy) => {
          proxy.on('proxyRes', (proxyRes, _req, res) => {
            const contentType = proxyRes.headers['content-type'] || ''
            if (String(contentType).includes('text/event-stream')) {
              res.setHeader('Cache-Control', 'no-cache, no-transform')
              res.setHeader('X-Accel-Buffering', 'no')
            }
          })
        },
      },
    },
  },
  build: {
    target: 'esnext',
    sourcemap: false,
    rollupOptions: {
      external: ['canvas', 'fs', 'path'],
      output: {
        // The prerender build runs in Node, where these packages stay external
        manualChunks: isSsrBuild
          ? undefined
          : {
              vendor: ['react', 'react-dom'],
              router: ['react-router-dom'],
              motion: ['framer-motion'],
            },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  optimizeDeps: {
    include: ['framer-motion'],
    exclude: ['framer-motion/dom']
  },
  ssr: {
    // CommonJS build without named exports, so Node cannot import it directly
    noExternal: ['react-helmet-async'],
  },
  assetsInclude: ['**/*.wasm'],
}))
