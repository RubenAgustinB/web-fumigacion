
"use client";

import { useState } from "react";

export default function FloatingNavbar() {

  const [active, setActive] = useState("inicio");

  const links = [
    { id: "inicio", nombre: "Inicio" },
    { id: "servicios", nombre: "Servicios" },
    { id: "proceso", nombre: "Proceso" },
    { id: "presupuesto", nombre: "Presupuesto" }
  ];

  return (
    <nav className="floating-navbar">

      {links.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          onClick={() => setActive(link.id)}
          className={active === link.id ? "active" : ""}
        >
          {link.nombre}
        </a>
      ))}

    </nav>
  );
}
