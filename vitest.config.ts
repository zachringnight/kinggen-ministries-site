import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "./"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    // Tests start from blank settings and set their own, so they pass the same way in a Vercel build.
    env: { ADMIN_PASSWORD: "", BLOB_READ_WRITE_TOKEN: "", NEXT_PUBLIC_SITE_URL: "" },
    include: ["**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    exclude: ["node_modules", ".next", "out"],
  },
});
