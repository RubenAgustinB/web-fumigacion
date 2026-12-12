
export default function WhatsAppButton() {

  const phone = "5491168311708";

  const message =
    "Hola, Fumigaciones Mata. Quisiera consultar por sus servicios.";

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <div className="whatsapp-floating">

      <span className="whatsapp-tooltip">
        ¿En qué podemos ayudarle?
      </span>

      <a
        className="whatsapp-button"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Consultar por WhatsApp"
      >

        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="32"
          height="32"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2a10 10 0 0 0-8.65 15L2 22l5.15-1.35A10 10 0 1 0 12 2zm0 1.8a8.2 8.2 0 1 1-4.4 15.12l-.32-.2-2.7.71.72-2.62-.21-.34A8.2 8.2 0 0 1 12 3.8z"/>

          <path d="M8.1 7.1c-.3 0-.6.1-.8.4-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.9 4.5 4 2.2.9 2.7.7 3.2.6.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.1-1.2-.1-.2-.3-.2-.6-.4l-1.8-.9c-.3-.1-.5-.2-.7.1l-.9 1c-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.1-.3 0-.4.2-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-1.9c-.1-.3-.3-.4-.6-.4z"/>
        </svg>

      </a>

    </div>
  );
}
