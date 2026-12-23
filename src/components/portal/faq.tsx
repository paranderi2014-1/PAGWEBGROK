import { FAQ } from "@/lib/portal/site";

/** Preguntas frecuentes: acordeón nativo, accesible por teclado y sin JS. */
export function Faq({ items = FAQ }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((item, index) => (
        <details key={item.q} className="faq-item" open={index === 0}>
          <summary>
            <span className="faq-q">{item.q}</span>
            <span className="faq-icon" aria-hidden="true" />
          </summary>
          <div className="faq-a">
            <p>{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
