import { ChevronDown } from "lucide-react";
import { FAQ } from "@/lib/portal/site";

/** Preguntas frecuentes: acordeón nativo con el componente original `.acc`. */
export function Faq({ items = FAQ }: { items?: { q: string; a: string }[] }) {
  return (
    <div>
      {items.map((item, index) => (
        <details key={item.q} className="acc" open={index === 0}>
          <summary>
            {item.q}
            <ChevronDown size={18} strokeWidth={1.8} aria-hidden="true" />
          </summary>
          <div className="acc-body">
            <p>{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
