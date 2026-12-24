import assert from "node:assert/strict";
import test from "node:test";
import { canPersistContactInEnvironment } from "./persistence-guard.ts";

test("production contact storage requires a durable database", () => {
  assert.equal(canPersistContactInEnvironment(true, "pglite"), false);
  assert.equal(canPersistContactInEnvironment(true, "neon"), true);
});

test("local preview may use the embedded database", () => {
  assert.equal(canPersistContactInEnvironment(false, "pglite"), true);
});
