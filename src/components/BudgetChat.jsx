
"use client";

import { useState } from "react";
import {
  ShieldCheck,
  RotateCcw,
  MessageCircle
} from "lucide-react";

export default function BudgetChat() {

  const [answers, setAnswers] = useState([]);

  const questions = [
    {
      question: "¡Hola! ¿Qué plaga necesita controlar?",
      options: [
        "Cucarachas",
        "Roedores",
        "Hormigas",
        "Mosquitos",
        "Pulgas",
        "Otra"
      ]
    },
    {
      question: "¿En qué tipo de espacio necesita el servicio?",
      options: [
        "Hogar",
        "Comercio",
        "Consorcio",
        "Otro"
      ]
    },
    {
      question: "¿En qué localidad se encuentra?",
      options: [
        "Rafael Calzada",
        "Burzaco",
        "Adrogué",
        "Temperley",
        "Otra localidad"
      ]
    },
    {
      question: "¿Desde cuándo tiene este problema?",
      options: [
        "Hace unos días",
        "Hace semanas",
        "Hace meses",
        "Servicio preventivo"
      ]
    }
  ];

  const currentStep = answers.length;
  const finished = currentStep === questions.length;

  function selectAnswer(answer) {
    setAnswers((previous) => [...previous, answer]);
  }

  function resetChat() {
    setAnswers([]);
  }

  function sendWhatsApp() {

    // Reemplazar por el número real de la empresa.
    const phone = "541168311708";

    if (!phone) {
      alert("Todavía no se configuró el número de WhatsApp.");
      return;
    }

    const message = `Hola, Fumigaciones Mata.
Quisiera solicitar un presupuesto.

Plaga: ${answers[0]}
Tipo de espacio: ${answers[1]}
Localidad: ${answers[2]}
Antigüedad del problema: ${answers[3]}

Muchas gracias.`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="budget" id="presupuesto">

      <div className="budget-header">

        <p className="section-label">
          SOLICITE SU PRESUPUESTO
        </p>

        <h2>
          Cuéntenos qué
          <br />
          <span>espacio es.</span>
        </h2>

        <p className="budget-description">
          Responda unas simples preguntas para que
          podamos conocer mejor su situación.
        </p>

      </div>

      <div className="chat-container">

        <div className="chat-header">

          <div className="chat-avatar">
            <ShieldCheck size={26} />
          </div>

          <div className="chat-profile">
            <h3>Fumigaciones Mata</h3>
            <p>Asistente de presupuestos</p>
          </div>

          <button
            className="chat-reset"
            onClick={resetChat}
            aria-label="Reiniciar conversación"
          >
            <RotateCcw size={20} />
          </button>

        </div>

        <div className="chat-progress">
          <div
            style={{
              width: `${currentStep / questions.length * 100}%`
            }}
          />
        </div>

        <div className="chat-body" aria-live="polite">

          {answers.map((answer, index) => (

            <div className="chat-exchange" key={index}>

              <div className="chat-message bot">
                {questions[index].question}
              </div>

              <div className="chat-message user">
                {answer}
              </div>

            </div>

          ))}

          {!finished ? (

            <>
              <div className="chat-message bot">
                {questions[currentStep].question}
              </div>

              <div className="chat-options">

                {questions[currentStep].options.map((option) => (

                  <button
                    key={option}
                    onClick={() => selectAnswer(option)}
                  >
                    {option}
                  </button>

                ))}

              </div>
            </>

          ) : (

            <>
              <div className="chat-message bot">
                ¡Muchas gracias! Su consulta está lista.
                Envíenos sus respuestas por WhatsApp
                para continuar.
              </div>

              <button
                className="chat-whatsapp"
                onClick={sendWhatsApp}
              >
                <MessageCircle size={20} />
                Enviar por WhatsApp
              </button>
            </>

          )}

        </div>

      </div>

    </section>
  );
}
