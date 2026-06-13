import { defineConfig } from 'vite';

export default defineConfig({
    base: '/smart-kitchen-app/', // Crucial for GitHub Pages to find your files!
    root: '.',                   // Sets the project root directory
    server: {
        port: 5173,
        open: true,              // Automatically opens the app in your browser locally
        host: true               // Exposes network hosting seamlessly
    },
    build: {
        outDir: 'dist'
    }
});
