import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({

    plugins: [

        react(),

        VitePWA({

            registerType: 'autoUpdate',

            manifest: {

                name: 'همیار درس',

                short_name: 'همیار درس',

                description:
                    'آزمون آنلاین و آزمون شبیه‌ساز آیین نامه رانندگی',

                theme_color: '#1976d2',

                background_color: '#ffffff',

                display: 'standalone',

                start_url: '/',

                scope: '/',

                lang: 'fa',

                dir: 'rtl',

                icons: [

                    {
                        src: '/pwa-192x192.png',
                        sizes: '192x192',
                        type: 'image/png',
                    },

                    {
                        src: '/pwa-512x512.png',
                        sizes: '512x512',
                        type: 'image/png',
                    },

                    {
                        src: '/pwa-512x512.png',
                        sizes: '512x512',
                        type: 'image/png',
                        purpose: 'any maskable',
                    },

                ],

            },

        }),

    ],

});