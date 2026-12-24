import assert from "node:assert/strict";
import test from "node:test";
import { getAppLaunchUrl, type AppEntry } from "./apps.ts";

function entry(overrides: Partial<AppEntry> = {}): Pick<AppEntry, "status" | "url"> {
  return { status: "disponible", url: "https://lexia.example/app", ...overrides };
}

test("only available apps with HTTPS URLs can be launched", () => {
  assert.equal(getAppLaunchUrl(entry()), "https://lexia.example/app");
});

test("development and demonstration apps never expose launch URLs", () => {
  assert.equal(getAppLaunchUrl(entry({ status: "en-desarrollo" })), undefined);
  assert.equal(getAppLaunchUrl(entry({ status: "demostracion" })), undefined);
  assert.equal(getAppLaunchUrl(entry({ status: "proximamente" })), undefined);
});

test("non-HTTPS and malformed URLs are rejected", () => {
  assert.equal(getAppLaunchUrl(entry({ url: "http://lexia.example/app" })), undefined);
  assert.equal(getAppLaunchUrl(entry({ url: "javascript:alert(1)" })), undefined);
  assert.equal(getAppLaunchUrl(entry({ url: "not-a-url" })), undefined);
});

test("available apps without a URL remain on their public detail page", () => {
  assert.equal(getAppLaunchUrl(entry({ url: undefined })), undefined);
});
