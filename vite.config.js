// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            // Isolate the large Spline runtime
            if (id.includes('@splinetool/runtime')) {
              return 'vendor_spline';
            }
            // Isolate the core three.js library
            if (id.includes('three')) {
              return 'vendor_three';
            }
            // Isolate animation libraries
            if (id.includes('gsap') || id.includes('framer-motion')) {
              return 'vendor_animation';
            }
            // Isolate react-three libraries
            if (id.includes('@react-three/fiber') || id.includes('@react-three/drei')) {
              return 'vendor_react_three';
            }
            // Isolate react-router
            if (id.includes('react-router-dom')) {
                return 'vendor_router';
            }
            // Isolate react and react-dom
            if (id.includes('react-dom') || id.includes('react')) {
              return 'vendor_react';
            }
            // Bundle all other smaller libraries into a general vendor file
            return 'vendor';
          }
        },
      },
    },
  },
  // ... your 'test' config if you have one
});