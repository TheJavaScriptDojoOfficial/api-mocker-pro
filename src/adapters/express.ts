// Wrapper for Express framework
export function apiMockerExpress(options?: { mocksDir?: string }) {
  return (
    _req: unknown,
    _res: unknown,
    next: (err?: unknown) => void
  ) => {
    // TODO: integrate core middleware
    next();
  };
}
