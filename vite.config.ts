import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { nitro } from "nitro/vite";

export default defineConfig({
  // The plugins array MUST be at the root level
  plugins: [
    process.env.VERCEL ? nitro({ preset: "vercel" }) : null,
  ].filter(Boolean),
  tanstackStart: {
    server: { entry: "server" },
  },
});