// Wrapper for Webpack (e.g. devServer.before)
export function apiMockerWebpack(options?: { mocksDir?: string }) {
  return (config: Record<string, unknown>): Record<string, unknown> => {
    // TODO: add devServer setup to serve mocks
    return config;
  };
}
