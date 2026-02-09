import { describe, it, expect } from "vitest";
import { matchRoute } from "../../src/core/matcher";

describe("matcher", () => {
  it("matches static path", () => {
    const result = matchRoute("/api/users", "/api/users");
    expect(result).not.toBe(false);
    if (result) expect(result.params).toEqual({});
  });

  it("matches param path", () => {
    const result = matchRoute("/api/users/:id", "/api/users/42");
    expect(result).not.toBe(false);
    if (result) expect(result.params).toEqual({ id: "42" });
  });
});
