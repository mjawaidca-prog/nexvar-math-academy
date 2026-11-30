import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

// Unit tests only — no database, no network. The "@" alias mirrors
// tsconfig's paths so tests import the app modules exactly as the
// app does.
export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL(".", import.meta.url)).replace(/\/$/, ""),
    },
  },
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
  },
});
