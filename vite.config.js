import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                index: resolve(__dirname, "index.html"),
                login: resolve(__dirname, "login.html"),
                signup: resolve(__dirname, "signup.html"),
                main: resolve(__dirname, "main.html"),
                add: resolve(__dirname, "add.html"),
                closet: resolve(__dirname, "closet.html"),
                eachClothing: resolve(__dirname, "eachClothing.html"),
                profile: resolve(__dirname, "profile.html")
            }
        }
    }
});