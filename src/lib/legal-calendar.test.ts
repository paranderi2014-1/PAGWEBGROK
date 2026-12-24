import assert from "node:assert/strict";
import test from "node:test";
import { calcularPlazoProcesal } from "./legal-calendar.ts";

test("2026 referential holidays are excluded from working-day calculations", () => {
  const result = calcularPlazoProcesal(1, "2026-04-01");
  assert.equal(result.fechaVencimientoEstimada, "2026-04-06");
  assert.match(result.nota, /referencial/i);
});

test("years without a loaded holiday calendar are explicitly flagged", () => {
  const result = calcularPlazoProcesal(1, "2027-01-01");
  assert.equal(result.fechaVencimientoEstimada, "2027-01-04");
  assert.match(result.nota, /2027.*no está cubierto/i);
});

test("a calculation crossing into an uncovered year is explicitly flagged", () => {
  const result = calcularPlazoProcesal(1, "2026-12-31");
  assert.equal(result.fechaVencimientoEstimada, "2027-01-01");
  assert.match(result.nota, /2027.*no está cubierto/i);
});
