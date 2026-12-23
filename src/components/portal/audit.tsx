import { Link } from "@tanstack/react-router";
import {
  AUDIT_FINDINGS,
  AUDIT_SUMMARY,
  FIX_LABEL,
  type AuditFinding,
} from "@/lib/portal/audit";
import { useCenterHighlight } from "./effects";
import { Trace } from "./section";

/** Tabla compacta para la portada: el registro completo vive en /auditoria. */
export function AuditTable() {
  return (
    <div className="ledger-table-wrap">
      <table className="ledger-table">
        <caption className="sr-only">Registro de auditoría técnica del portal</caption>
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Área</th>
            <th scope="col">Hallazgo</th>
            <th scope="col">Severidad</th>
            <th scope="col">Estado</th>
          </tr>
        </thead>
        <tbody>
          {AUDIT_FINDINGS.map((finding) => (
            <tr key={finding.id}>
              <td className="mono">{finding.id}</td>
              <td>{finding.area}</td>
              <td>{finding.title}</td>
              <td>
                <span className={`sev sev-${finding.severity}`}>{finding.severity}</span>
              </td>
              <td>
                <span className={`fix fix-${finding.state}`}>{FIX_LABEL[finding.state]}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="ledger-summary">
        <p>
          <strong>{AUDIT_SUMMARY.rootCause}</strong>
        </p>
        <p>{AUDIT_SUMMARY.fixed}</p>
        <Link to="/auditoria" className="btn btn-line btn-sm">
          Ver el registro completo
        </Link>
      </div>
    </div>
  );
}

/** Registro expandido, con causa, impacto, reparación y prueba por hallazgo. */
export function AuditLedger() {
  useCenterHighlight(".ledger-row");

  return (
    <div className="ledger">
      <div className="ledger-facts">
        <div>
          <span className="mono">Alcance</span>
          <p>{AUDIT_SUMMARY.reviewed}</p>
        </div>
        <div>
          <span className="mono">Dependencias</span>
          <p>{AUDIT_SUMMARY.alerts}</p>
        </div>
        <div>
          <span className="mono">Causa raíz</span>
          <p>{AUDIT_SUMMARY.rootCause}</p>
        </div>
        <div>
          <span className="mono">Resultado</span>
          <p>{AUDIT_SUMMARY.fixed}</p>
        </div>
      </div>

      <ol className="ledger-list">
        {AUDIT_FINDINGS.map((finding) => (
          <LedgerRow key={finding.id} finding={finding} />
        ))}
      </ol>
    </div>
  );
}

function LedgerRow({ finding }: { finding: AuditFinding }) {
  return (
    <li className="ledger-row">
      <div className="ledger-row-head">
        <span className="mono ledger-id">{finding.id}</span>
        <span className={`sev sev-${finding.severity}`}>{finding.severity}</span>
        <span className="ledger-area">{finding.area}</span>
        <span className={`fix fix-${finding.state}`}>{FIX_LABEL[finding.state]}</span>
      </div>
      <h3>{finding.title}</h3>
      <dl className="ledger-detail">
        <div>
          <dt>Causa</dt>
          <dd>{finding.cause}</dd>
        </div>
        <div>
          <dt>Impacto</dt>
          <dd>{finding.impact}</dd>
        </div>
        <div>
          <dt>Reparación</dt>
          <dd>{finding.fix}</dd>
        </div>
        <div>
          <dt>Prueba</dt>
          <dd>{finding.proof}</dd>
        </div>
      </dl>
      <div className="ledger-row-foot">
        <code>{finding.file}</code>
        <Trace>verificado en esta rama</Trace>
      </div>
    </li>
  );
}
