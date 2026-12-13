import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * The site is a static single-page app with no backend of its own — both forms
 * hand off to Web3Forms from the browser, so there is nothing to proxy and no
 * server-side config to share. `.env` therefore lives here in frontend/ and
 * holds one public key.
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],

  build: {
    /*
     * Build out to the project root so dist/ stays where it has always been
     * deployed from, rather than nesting at frontend/dist.
     */
    outDir: "../dist",
    emptyOutDir: true,
  },

  server: {
    port: 5173,
    open: true,
  },
});
