import { describe, it, expect, beforeEach } from "vitest";
import { loadState, saveState, clearState } from "./storage";

describe("storage", () => {
  beforeEach(() => localStorage.clear());

  it("saves and loads state", () => {
    saveState({ ok: true, x: 1 });
    expect(loadState()).toEqual({ ok: true, x: 1 });
  });

  it("clears state", () => {
    saveState({ ok: true });
    clearState();
    expect(loadState()).toBeUndefined();
  });
});
