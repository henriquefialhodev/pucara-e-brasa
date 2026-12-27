import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Several pages, so an unknown address is an error and not the first page.
  appType: "mpa",
  build: {
    // Inlined files become data: URLs, which the security policy blocks.
    assetsInlineLimit: 0,
    rolldownOptions: {
      input: ["index.html", "en/index.html", "404.html"],
    },
  },
});
