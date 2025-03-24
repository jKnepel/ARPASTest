import { defineConfig } from 'vite';

export default defineConfig({
    server: {
        open: true, // Automatically opens the browser
        port: 5173, // Default port
    },
    base: './', // Ensures proper path handling
});
