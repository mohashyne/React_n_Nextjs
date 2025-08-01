import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // if your index.html in the base of the project, you don't need this
  root: "src",
});
