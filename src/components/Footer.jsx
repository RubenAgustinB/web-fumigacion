
import {
  MapPin,
  Phone,
  MessageCircle
} from "lucide-react";

export default function Footer() {

  const year = new Date().getFullYear();

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* INFORMACIÓN DE LA EMPRESA */}

        <div className="footer-brand">

          <h2>FUMIGACIONES MATA</h2>

          <p>
            Control profesional de plagas para hogares,
            comercios y consorcios.
          </p>

        </div>

        {/* NAVEGACIÓN */}

        <div className="footer-navigation">

          <h3>Navegación</h3>

          <a href="#inicio">Inicio</a>
          <a href="#servicios">Servicios</a>
          <a href="#proceso">Cómo trabajamos</a>
          <a href="#presupuesto">Presupuesto</a>

        </div>

        {/* CONTACTO */}

        <div className="footer-contact">

          <h3>Contacto</h3>

          <p>
            <MapPin size={18} />
            Rafael Calzada, Buenos Aires
          </p>

          <a href="tel:+5491168311708">
            <Phone size={18} />
            11 6831-1708
          </a>

          <a
            href="https://wa.me/5491168311708" 
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>

        </div>

      </div>

      {/* DERECHOS Y FIRMA */}

      <div className="footer-bottom">

        <p>
          © {year} Fumigaciones Mata.
          Todos los derechos reservados.
        </p>

        <p className="footer-developer">
          Desarrollado por <strong>RBN WEBS</strong>
        </p>

      </div>

    </footer>
  );
}
