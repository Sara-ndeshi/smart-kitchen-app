import { defineConfig } from 'vite';

export default defineConfig({
    root: '.', // Sets the project root directory
    server: {
        port: 5173,
        open: true // Automatically opens the app in your browser when you start it
    },
    build: {
        outDir: 'dist'
    }
});
