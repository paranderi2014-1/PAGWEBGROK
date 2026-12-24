import { APPS, type AppEntry } from "@/lib/portal/apps";
import { AppCard } from "./app-card";

/** Los doce pilares del ecosistema como tarjetas oscuras del diseño original. */
export function Pillars({ apps = APPS }: { apps?: AppEntry[] }) {
  return (
    <div className="cards">
      {apps.map((app, index) => (
        <AppCard key={app.slug} app={app} delay={index} />
      ))}
    </div>
  );
}
