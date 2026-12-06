import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const sourceRoot = fileURLToPath(new URL("./src/", import.meta.url));

export default defineConfig({
  resolve: {
    // Admite las dos convenciones de alias utilizadas en las fases anteriores.
    alias: [
      { find: /^@\/src\//, replacement: sourceRoot },
      { find: /^@\//, replacement: sourceRoot },
    ],
  },
  test: {
    environment: "node",
    include: ["tests/unit/**/*.test.ts"],
    restoreMocks: true,
  },
});
