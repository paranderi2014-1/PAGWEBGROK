const REFERENTIAL_HOLIDAYS_2026 = new Set([
  "2026-01-01",
  "2026-03-01",
  "2026-04-02",
  "2026-04-03",
  "2026-05-01",
  "2026-05-14",
  "2026-05-15",
  "2026-06-12",
  "2026-08-15",
  "2026-09-29",
  "2026-12-08",
  "2026-12-25",
]);

export type ProceduralDeadlineEstimate = {
  diasHabiles: number;
  fechaInicio: string;
  fechaVencimientoEstimada: string;
  feriadosExcluidos: string[];
  nota: string;
};

export function calcularPlazoProcesal(
  diasHabiles: number,
  fechaInicioIso?: string,
): ProceduralDeadlineEstimate {
  const safeDays = Math.max(
    1,
    Math.min(90, Math.round(Number.isFinite(diasHabiles) ? diasHabiles : 5)),
  );
  const start = fechaInicioIso ? new Date(`${fechaInicioIso}T12:00:00Z`) : new Date();
  const validStart = Number.isNaN(start.getTime()) ? new Date() : start;
  const cursor = new Date(validStart);
  const skippedHolidays: string[] = [];
  let counted = 0;

  while (counted < safeDays) {
    cursor.setUTCDate(cursor.getUTCDate() + 1);
    const day = cursor.getUTCDay();
    const iso = cursor.toISOString().slice(0, 10);
    if (day === 0 || day === 6) continue;
    if (REFERENTIAL_HOLIDAYS_2026.has(iso)) {
      skippedHolidays.push(iso);
      continue;
    }
    counted += 1;
  }

  const firstYear = validStart.getUTCFullYear();
  const lastYear = cursor.getUTCFullYear();
  const uncoveredYears: number[] = [];
  for (let year = firstYear; year <= lastYear; year += 1) {
    if (year !== 2026) uncoveredYears.push(year);
  }

  const note =
    uncoveredYears.length > 0
      ? `Estimación no concluyente: el calendario de feriados disponible es solo referencial para 2026; el período incluye ${uncoveredYears.join(", ")} y ese año no está cubierto. Verifique feriados, asuetos y acordadas oficiales de la CSJ antes de computar el vencimiento.`
      : "Estimación referencial para 2026 según días hábiles y feriados cargados; no sustituye la verificación de feriados, asuetos y acordadas oficiales de la CSJ ni las reglas del fuero aplicable.";

  return {
    diasHabiles: safeDays,
    fechaInicio: validStart.toISOString().slice(0, 10),
    fechaVencimientoEstimada: cursor.toISOString().slice(0, 10),
    feriadosExcluidos: skippedHolidays,
    nota: note,
  };
}
