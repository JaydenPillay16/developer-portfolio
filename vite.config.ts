import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({command, isSsrBuild}) => ({
  plugins: [react()],
  // Keep React for Fast Refresh and static HTML. Only the browser build needs hydration.
  resolve: command === "build" && !isSsrBuild ? {
    alias: {
      "react-dom": "preact/compat",
      "react/jsx-runtime": "preact/jsx-runtime",
      "react": "preact/compat",
    },
  } : undefined,
}));
