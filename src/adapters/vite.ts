// Wrapper for Vite
export function apiMockerVite(options?: { mocksDir?: string }) {
  return {
    name: "api-mocker-pro",
    configureServer() {
      // TODO: integrate core middleware with Vite dev server
    },
  };
}
