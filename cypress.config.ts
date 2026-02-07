import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "https://enterprise-app.example",
    setupNodeEvents(on, config) {
      return config;
    }
  }
});
