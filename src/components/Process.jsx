
import {
  MessageCircle,
  Search,
  ShieldCheck,
  FileCheck
} from "lucide-react";

export default function Process() {

  const steps = [
    {
      icon: MessageCircle,
      title: "Nos cuenta qué sucede",
      description: "Identificamos el problema y las características del espacio."
    },
    {
      icon: Search,
      title: "Inspección y diagnóstico",
      description: "Evaluamos la situación y definimos el tratamiento adecuado."
    },
    {
      icon: ShieldCheck,
      title: "Realizamos el tratamiento",
      description: "Aplicamos productos habilitados según el tipo de plaga."
    },
    {
      icon: FileCheck,
      title: "Entrega del certificado",
      description: "Entregamos la constancia del servicio realizado."
    }
  ];

  return (
    <section className="process" id="proceso">

      <div className="process-header">

        <p className="section-label">
          CÓMO TRABAJAMOS
        </p>

        <h2>
          Cuatro pasos,
          <br />
          <span>cero preocupaciones.</span>
        </h2>

        <p className="process-description">
          Un servicio pensado para brindar tranquilidad
          desde el primer contacto.
        </p>

      </div>

      <div className="process-steps">

        {steps.map((step, index) => (

          <article className="process-step" key={step.title}>

            <div className="process-icon">
              <step.icon size={28} strokeWidth={1.5} />
            </div>

            <div className="process-content">

              <p className="process-number">
                PASO 0{index + 1}
              </p>

              <h3>{step.title}</h3>

              <p className="process-text">
                {step.description}
              </p>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}
