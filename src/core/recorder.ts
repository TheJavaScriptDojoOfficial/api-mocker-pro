// Record Mode: fetch and save API responses
import type { ApiMockerConfig } from "./config";

export async function recordResponse(
  config: ApiMockerConfig,
  url: string,
  response: { status: number; body: unknown }
): Promise<void> {
  // TODO: write to mocksDir (e.g. by method + path)
  void config;
  void url;
  void response;
}
