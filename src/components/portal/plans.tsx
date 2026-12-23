import { Link } from "@tanstack/react-router";
import { PAYMENT_MODALITIES, PAYMENT_STATUS, PLANS } from "@/lib/portal/site";
import { Trace } from "./section";

export function Plans() {
  return (
    <div className="plans">
      <div className="plan-grid">
        {PLANS.map((plan) => (
          <article key={plan.name} className={`plan ${plan.featured ? "is-featured" : ""}`}>
            <div className="plan-head">
              <h3>{plan.name}</h3>
              <span className="plan-modality">{plan.modality}</span>
            </div>
            <p className="plan-summary">{plan.summary}</p>
            <ul className="plan-list">
              {plan.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {plan.note && <p className="plan-note">{plan.note}</p>}
            <Link
              to={plan.featured ? "/demo" : "/contacto"}
              className={`btn ${plan.featured ? "btn-solid" : "btn-line"} btn-sm`}
            >
              {plan.featured ? "Solicitar prueba" : "Consultar modalidad"}
            </Link>
          </article>
        ))}
      </div>

      <div className="plan-footer">
        <div>
          <h3>Modalidades de pago previstas</h3>
          <ul className="plan-payments">
            {PAYMENT_MODALITIES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="plan-footer-note">
          <Trace>Estado comercial</Trace>
          <p>{PAYMENT_STATUS}</p>
        </div>
      </div>
    </div>
  );
}
