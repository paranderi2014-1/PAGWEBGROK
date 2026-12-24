import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import {
  consumeRateLimit,
  getClientAddress,
  readBoundedJson,
  resetRateLimitsForTests,
} from "./request-guard.ts";

afterEach(() => resetRateLimitsForTests());

test("rate limit blocks the request after the configured allowance", () => {
  assert.equal(consumeRateLimit("chat:192.0.2.1", 2, 60_000, 1).allowed, true);
  assert.equal(consumeRateLimit("chat:192.0.2.1", 2, 60_000, 2).allowed, true);
  const blocked = consumeRateLimit("chat:192.0.2.1", 2, 60_000, 3);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.retryAfterSeconds, 60);
});

test("rate limit starts a new window after expiry", () => {
  consumeRateLimit("chat:192.0.2.1", 1, 1_000, 1);
  assert.equal(consumeRateLimit("chat:192.0.2.1", 1, 1_000, 1_001).allowed, true);
});

test("client address prefers the platform-provided real IP", () => {
  const request = new Request("https://example.test", {
    headers: { "x-real-ip": "192.0.2.9", "x-forwarded-for": "198.51.100.4, 192.0.2.9" },
  });
  assert.equal(getClientAddress(request), "192.0.2.9");
});

test("bounded JSON reader accepts a body within its byte limit", async () => {
  const request = new Request("https://example.test", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ prompt: "consulta" }),
  });
  const result = await readBoundedJson<{ prompt: string }>(request, 128);
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.value.prompt, "consulta");
});

test("bounded JSON reader rejects an oversized streamed body", async () => {
  const request = new Request("https://example.test", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ prompt: "x".repeat(512) }),
  });
  const result = await readBoundedJson(request, 64);
  assert.deepEqual(result, { ok: false, status: 413, message: "El cuerpo de la solicitud supera el tamaño permitido." });
});

test("bounded JSON reader rejects malformed JSON", async () => {
  const request = new Request("https://example.test", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{",
  });
  const result = await readBoundedJson(request, 64);
  assert.deepEqual(result, { ok: false, status: 400, message: "El cuerpo de la solicitud no contiene JSON válido." });
});
