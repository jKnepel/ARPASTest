import { defineConfig } from 'vite';

export default defineConfig({
    root: 'src',
    build: { outDir: '../dist' },
    publicDir: 'public',
    server: {
        open: true,
        host: '0.0.0.0',
        port: 3000,
        allowedHosts: [ // add your ngrok hosts here
            
        ]
    },
});
