import { describe, it, expect } from "vitest";
import { apiMockerExpress } from "../../src/adapters/express";

describe("express adapter", () => {
  it("returns a function", () => {
    const mw = apiMockerExpress();
    expect(typeof mw).toBe("function");
    expect(mw.length).toBe(3);
  });
});
