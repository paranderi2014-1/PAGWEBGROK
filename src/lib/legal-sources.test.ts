import assert from "node:assert/strict";
import test from "node:test";
import { classifyOfficialSource, resolveOfficialRedirect } from "./legal-sources.ts";

test("only HTTPS URLs on official domains are accepted", () => {
  assert.equal(classifyOfficialSource("https://www.bacn.gov.py/leyes-paraguayas").valid, true);
  assert.equal(classifyOfficialSource("http://www.bacn.gov.py/leyes-paraguayas").valid, false);
  assert.equal(classifyOfficialSource("https://www.bacn.gov.py:8443/leyes-paraguayas").valid, false);
  assert.equal(classifyOfficialSource("https://user:pass@www.bacn.gov.py/leyes-paraguayas").valid, false);
});

test("official domain matching rejects suffix spoofing and private hosts", () => {
  assert.equal(classifyOfficialSource("https://bacn.gov.py.attacker.example/doc").valid, false);
  assert.equal(classifyOfficialSource("https://127.0.0.1/doc").valid, false);
  assert.equal(classifyOfficialSource("https://localhost/doc").valid, false);
});

test("relative official redirects resolve against the current URL", () => {
  assert.equal(
    resolveOfficialRedirect("https://www.bacn.gov.py/leyes", "/leyes-paraguayas/123"),
    "https://www.bacn.gov.py/leyes-paraguayas/123",
  );
});

test("redirects outside the HTTPS official allowlist are rejected", () => {
  assert.equal(resolveOfficialRedirect("https://www.bacn.gov.py/leyes", "https://example.com/"), null);
  assert.equal(resolveOfficialRedirect("https://www.bacn.gov.py/leyes", "http://www.bacn.gov.py/"), null);
  assert.equal(resolveOfficialRedirect("https://www.bacn.gov.py/leyes", "//127.0.0.1/private"), null);
});
