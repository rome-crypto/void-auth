import { describe, expect, it } from "vitest";

import { authenticate, validateEmail, validatePassword } from "./auth";

describe("validateEmail", () => {
  it("accepts a valid email", () => {
    expect(validateEmail("user@example.com")).toBe(true);
  });

  it("rejects an email without @", () => {
    expect(validateEmail("userexample.com")).toBe(false);
  });

  it("rejects an email without a domain", () => {
    expect(validateEmail("user@")).toBe(false);
  });

  it("rejects an email containing whitespace", () => {
    expect(validateEmail("user @example.com")).toBe(false);
  });
});

describe("validatePassword", () => {
  it("accepts passwords with at least 8 characters", () => {
    expect(validatePassword("password123")).toBe(true);
  });

  it("rejects passwords shorter than 8 characters", () => {
    expect(validatePassword("1234567")).toBe(false);
  });
});

describe("authenticate", () => {
  it("accepts valid demo credentials", () => {
    expect(authenticate("demo@void.system", "VoidAccess2026!")).toBe(true);
  });

  it("accepts email in different letter case", () => {
    expect(authenticate("DEMO@VOID.SYSTEM", "VoidAccess2026!")).toBe(true);
  });

  it("rejects an incorrect password", () => {
    expect(authenticate("demo@void.system", "wrong-password")).toBe(false);
  });

  it("rejects an incorrect email", () => {
    expect(authenticate("wrong@example.com", "VoidAccess2026!")).toBe(false);
  });
});
