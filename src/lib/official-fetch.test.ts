import assert from "node:assert/strict";
import test from "node:test";
import { fetchOfficialResponse, readLimitedResponseText } from "./official-fetch.server.ts";

test("official fetch follows a relative redirect only inside the official HTTPS allowlist", async () => {
  const seen: string[] = [];
  const fetcher: typeof fetch = async (input) => {
    const url = String(input);
    seen.push(url);
    if (seen.length === 1) return new Response(null, { status: 302, headers: { location: "/leyes-paraguayas/9580" } });
    return new Response("documento oficial", { status: 200 });
  };
  const response = await fetchOfficialResponse("https://www.bacn.gov.py/leyes-paraguayas", { method: "GET" }, fetcher);
  assert.equal(response.status, 200);
  assert.deepEqual(seen, [
    "https://www.bacn.gov.py/leyes-paraguayas",
    "https://www.bacn.gov.py/leyes-paraguayas/9580",
  ]);
});

test("official fetch stops before requesting a non-official redirect target", async () => {
  const seen: string[] = [];
  const fetcher: typeof fetch = async (input) => {
    seen.push(String(input));
    return new Response(null, { status: 302, headers: { location: "https://attacker.example/collect" } });
  };
  await assert.rejects(
    fetchOfficialResponse("https://www.bacn.gov.py/leyes", { method: "GET" }, fetcher),
    /redirección.*no oficial/i,
  );
  assert.deepEqual(seen, ["https://www.bacn.gov.py/leyes"]);
});

test("official response text is capped by bytes, not by the final string slice", async () => {
  const response = new Response("x".repeat(128));
  await assert.rejects(readLimitedResponseText(response, 32), /supera el tamaño máximo/i);
});
