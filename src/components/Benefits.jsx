
import {
  ShieldCheck,
  FileCheck,
  MapPin
} from "lucide-react";

export default function Benefits() {

  const benefits = [
    {
      icon: ShieldCheck,
      title: "Productos habilitados",
      description: "Productos autorizados para el control de plagas."
    },
    {
      icon: FileCheck,
      title: "Certificado incluido",
      description: "Constancia del servicio realizado."
    },
    {
      icon: MapPin,
      title: "Atención local",
      description: "Rafael Calzada y alrededores."
    }
  ];

  return (
    <section className="benefits">

      {benefits.map((benefit) => (
        <article
          className="benefit-item"
          key={benefit.title}
        >

          <div className="benefit-icon">
            <benefit.icon size={28} strokeWidth={1.5} />
          </div>

          <div className="benefit-content">
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </div>

        </article>
      ))}

    </section>
  );
}
