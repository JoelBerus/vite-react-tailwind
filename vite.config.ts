import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import artic from "@artic/bridge/vite";

export default defineConfig({
  plugins: [artic(), react()],
});
