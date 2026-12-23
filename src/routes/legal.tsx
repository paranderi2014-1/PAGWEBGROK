import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/site-shell";
import { PageHero } from "@/components/site/ui";

export const Route = createFileRoute("/legal")({
  head: () => ({
    meta: [
      { title: "Marco legal · Privacidad y aviso de IA · LexIA Paraguay" },
      {
        name: "description",
        content:
          "Marco legal de LexIAParaguay: identificación del titular, política de privacidad, aviso legal de inteligencia artificial y términos y condiciones de uso.",
      },
    ],
  }),
  component: LegalPage,
});

function LegalPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Marco legal"
        title="Privacidad, inteligencia artificial y condiciones de uso"
        lead="Este documento resume las condiciones aplicables al uso del portal y del ecosistema LXS. La aceptación es obligatoria para crear una cuenta y utilizar las aplicaciones."
      >
        <Link to="/contacto" className="lxs-btn lxs-btn-ghost">
          Consultar por escrito
        </Link>
      </PageHero>

      <section className="lxs-section lxs-section-tight">
        <div className="lxs-prose reveal">
          <h2>I. Identificación del titular y responsable</h2>
          <p>
            El portal LexIAParaguay y el ecosistema LXS — Legal Experience System son titularidad y
            responsabilidad de:
          </p>
          <ul>
            <li>
              <strong>Titular / Responsable:</strong> Abg. Cristhian Paranderi
            </li>
            <li>
              <strong>Domicilio:</strong> Asunción, República del Paraguay
            </li>
            <li>
              <strong>Teléfono / WhatsApp:</strong> +595 983 649 896
            </li>
            <li>
              <strong>Correo electrónico:</strong> abgparanderi1@gmail.com
            </li>
          </ul>
          <p>
            El registro, acceso o utilización del portal atribuye la condición de Usuario e implica la
            lectura, comprensión y aceptación plena de las disposiciones contenidas en este documento.
          </p>

          <h2>II. Política de privacidad y protección de datos</h2>
          <p>
            La presente política regula la recopilación, el almacenamiento, el uso y la protección de
            los datos personales ingresados por los usuarios al utilizar el portal y las aplicaciones
            del ecosistema.
          </p>
          <h3>Datos que recopilamos</h3>
          <ul>
            <li>
              <strong>Datos de registro y cuenta:</strong> nombre y apellido, correo electrónico,
              teléfono, organización y credenciales de acceso.
            </li>
            <li>
              <strong>Datos técnicos y de navegación:</strong> dirección IP, tipo de dispositivo,
              navegador, registros de actividad y fecha y hora de acceso.
            </li>
            <li>
              <strong>Consultas y documentos cargados:</strong> textos, borradores, contratos y
              archivos introducidos para ser procesados por las herramientas del ecosistema.
            </li>
          </ul>
          <h3>Secreto profesional y confidencialidad</h3>
          <ul>
            <li>
              El Usuario conserva la titularidad sobre los documentos, hechos y textos que ingresa, así
              como sobre los resultados generados a partir de ellos.
            </li>
            <li>
              Los textos, expedientes y consultas privadas no se utilizan para entrenar modelos
              públicos de inteligencia artificial ni se divulgan o comercializan a terceros.
            </li>
            <li>
              El Usuario se compromete a anonimizar datos personales identificatorios, datos sensibles
              o secretos comerciales de terceros antes de ingresar documentos o casos reales.
            </li>
          </ul>
          <h3>Finalidad del tratamiento</h3>
          <ul>
            <li>Proveer, operar y mantener las funcionalidades del ecosistema.</li>
            <li>Gestionar el alta, la autenticación, el soporte y la atención al cliente.</li>
            <li>Administrar suscripciones y emitir comprobantes conforme a la normativa vigente.</li>
            <li>Mejorar el rendimiento, la estabilidad y la seguridad de la plataforma.</li>
            <li>Enviar comunicaciones operativas vinculadas a la cuenta del Usuario.</li>
          </ul>
          <h3>Derechos del usuario</h3>
          <p>
            El Usuario puede solicitar el acceso, la rectificación, la actualización o la supresión de
            sus datos escribiendo a{" "}
            <a href="mailto:abgparanderi1@gmail.com">abgparanderi1@gmail.com</a>.
          </p>

          <h2>III. Aviso legal y descargo de responsabilidad de IA</h2>
          <p>
            <strong>Aviso de IA:</strong> LexIAParaguay utiliza inteligencia artificial y puede cometer
            errores o citar normativa desactualizada. Sus respuestas son orientativas, no constituyen
            asesoramiento legal y requieren verificación obligatoria por un abogado matriculado. No
            ingrese datos sensibles sin anonimizar.
          </p>
          <p>
            Los resultados se generan de manera automatizada mediante modelos de lenguaje y
            procesamiento de lenguaje natural a partir de las instrucciones y documentos suministrados
            por el Usuario. El ecosistema no adopta decisiones automatizadas con efectos jurídicos ni
            sustituye el criterio del profesional del derecho.
          </p>

          <h2>IV. Términos y condiciones de uso</h2>
          <ul>
            <li>El portal es un sitio institucional y comercial del ecosistema LXS.</li>
            <li>
              Las aplicaciones son productos independientes; su disponibilidad se informa de manera
              explícita y puede encontrarse en desarrollo, beta privada o próxima a lanzarse.
            </li>
            <li>
              La suscripción es independiente de la autenticación: iniciar sesión no otorga acceso
              automático a todas las aplicaciones.
            </li>
            <li>
              No se simulan pagos ni se registran datos de tarjetas directamente en el portal.
            </li>
            <li>
              El Usuario se compromete a no utilizar la plataforma para fines ilícitos ni a intentar
              acceder a información de terceros sin autorización.
            </li>
          </ul>

          <h2>V. Textos de aceptación en la interfaz</h2>
          <p>
            <strong>Casilla de verificación en el registro:</strong> He leído y acepto la Política de
            Privacidad, el Aviso Legal de IA y los Términos y Condiciones de Uso de LexIAParaguay.
          </p>
          <p>
            La aceptación de este Marco Legal es obligatoria para crear una cuenta y utilizar el
            ecosistema. Para ejercer tus derechos sobre tus datos o plantear cualquier consulta
            escribinos a <a href="mailto:abgparanderi1@gmail.com">abgparanderi1@gmail.com</a>.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
