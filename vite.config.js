// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
//   resolve: {
//     alias: {
//       "@": new URL("./src", import.meta.url).pathname,
//     },
//   },
//   optimizeDeps: {
//     include: ["lottie-react"],
//   },
// });

// New Config
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path"; // ✅ import path module

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"), // ✅ proper cross-platform path resolution
    },
  },
  optimizeDeps: {
    include: ["lottie-react"],
  },
});
