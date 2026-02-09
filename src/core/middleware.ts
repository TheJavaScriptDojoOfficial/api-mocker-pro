// Main request interceptor
import type { ApiMockerConfig } from "./config";
import { matchRoute } from "./matcher";

export type IncomingRequest = {
  method: string;
  url: string;
  pathname: string;
};

export function createMiddleware(config: ApiMockerConfig) {
  return (req: IncomingRequest): Promise<{ body: unknown; status: number } | null> => {
    // TODO: resolve mock from config.mocksDir using matcher, return response or null
    void config;
    void req;
    return Promise.resolve(null);
  };
}
