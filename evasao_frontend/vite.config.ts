import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    allowedHosts: [
      'localhost',
      '127.0.0.1',
      '5175-i5dltid447ix89u99hvtj-cb667664.manus.computer',
      '.manus.computer'
    ]
    // Não precisa mais do historyApiFallback
  }
});
