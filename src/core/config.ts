// Configuration loading and validation (e.g. Zod)
import { z } from "zod";

export const configSchema = z.object({
  mocksDir: z.string().default("./mocks"),
  recordMode: z.boolean().default(false),
});

export type ApiMockerConfig = z.infer<typeof configSchema>;

export function loadConfig(overrides?: Partial<ApiMockerConfig>): ApiMockerConfig {
  return configSchema.parse(overrides ?? {});
}
