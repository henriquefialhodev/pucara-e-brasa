import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Inlined files become data: URLs, which the security policy blocks.
    assetsInlineLimit: 0,
  },
});
