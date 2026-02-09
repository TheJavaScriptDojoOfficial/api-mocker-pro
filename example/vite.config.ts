// Example Vite integration configuration
import { defineConfig } from "vite";
import { apiMockerVite } from "api-mocker-pro";

export default defineConfig({
  plugins: [apiMockerVite()],
});
