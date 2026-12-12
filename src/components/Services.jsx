
"use client";

import { useState } from "react";
import {
  Bug,
  Rat,
  ShieldCheck,
  Plus,
  Minus
} from "lucide-react";

export default function Services() {

  const [active, setActive] = useState(null);

  const services = [
    {
      icon: Bug,
      title: "Cucarachas",
      description: "Control de cucarachas en cocinas, comercios, hogares y espacios gastronómicos."
    },
    {
      icon: Rat,
      title: "Roedores",
      description: "Control y prevención de la presencia de ratas y ratones."
    },
    {
      icon: Bug,
      title: "Hormigas",
      description: "Tratamientos para controlar colonias de hormigas."
    },
    {
      icon: Bug,
      title: "Mosquitos",
      description: "Control de mosquitos en espacios interiores y exteriores."
    },
    {
      icon: Bug,
      title: "Pulgas y garrapatas",
      description: "Tratamientos para ambientes afectados por pulgas y garrapatas."
    },
    {
      icon: ShieldCheck,
      title: "Desinfección",
      description: "Desinfección de ambientes para hogares, comercios y consorcios."
    }
  ];

  function toggleService(index) {
    setActive(active === index ? null : index);
  }

  return (
    <section className="services" id="servicios">

      <div className="services-header">

        <p className="section-label">
          NUESTROS SERVICIOS
        </p>

        <h2>
          ¿Qué plagas
          <br />
          <span>controlamos?</span>
        </h2>

        <p className="services-description">
          Soluciones adaptadas a cada espacio
          y tipo de plaga.
        </p>

      </div>

      <div className="services-list">

        {services.map((service, index) => (

          <article
            className="service-item"
            key={service.title}
          >

            <button
              className="service-button"
              onClick={() => toggleService(index)}
              aria-expanded={active === index}
              aria-controls={`service-${index}`}
            >

              <div className="service-icon">
                <service.icon size={26} strokeWidth={1.5} />
              </div>

              <h3>{service.title}</h3>

              {active === index
                ? <Minus size={22} />
                : <Plus size={22} />
              }

            </button>

            <div
              id={`service-${index}`}
              className={`service-answer ${
                active === index ? "open" : ""
              }`}
              aria-hidden={active !== index}
            >
              <div>
                <p>{service.description}</p>
              </div>
            </div>

          </article>

        ))}

      </div>

    </section>
  );
}
