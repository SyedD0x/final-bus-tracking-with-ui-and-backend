import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
    // TanStack Start SSR/plugin – required for this project
    tanstackStart({
      // Add custom options here if needed
    }),
    react(),
  ],
  resolve: {
    tsconfigPaths: true,
  },
});
