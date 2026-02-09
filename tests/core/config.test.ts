import { describe, it, expect } from "vitest";
import { loadConfig, configSchema } from "../../src/core/config";

describe("config", () => {
  it("loads default config", () => {
    const config = loadConfig();
    expect(config.mocksDir).toBe("./mocks");
    expect(config.recordMode).toBe(false);
  });

  it("accepts overrides", () => {
    const config = loadConfig({ mocksDir: "./custom", recordMode: true });
    expect(config.mocksDir).toBe("./custom");
    expect(config.recordMode).toBe(true);
  });
});
