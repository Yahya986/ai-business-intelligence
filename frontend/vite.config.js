import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [
        react(),
        tailwindcss()
    ],

    server: {
        port: 5173,

        proxy: {
            "/upload": "http://127.0.0.1:8000",
            "/datasets": "http://127.0.0.1:8000",
            "/dashboard": "http://127.0.0.1:8000",
            "/sql": "http://127.0.0.1:8000",
            "/pipeline": "http://127.0.0.1:8000",
            "/ml": "http://127.0.0.1:8000",
            "/eda": "http://127.0.0.1:8000",
            "/ai": "http://127.0.0.1:8000",
            "/jobs": "http://127.0.0.1:8000"
        }
    }
});