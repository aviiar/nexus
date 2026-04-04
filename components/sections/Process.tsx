import FadeIn from "@/components/FadeIn";

const WA_START =
  "https://wa.me/5491100000000?text=Hola!%20Quiero%20empezar%20con%20NEXUS";

const steps = [
  {
    num: "01",
    title: "Escuchamos",
    desc: "Asesoría inicial gratuita. Entendemos tu cuerpo, tu rutina, tus objetivos.",
  },
  {
    num: "02",
    title: "Diseñamos",
    desc: "Creamos un protocolo IV personalizado para que cada sesión te acerque a tu mejor versión.",
  },
  {
    num: "03",
    title: "Acompañamos",
    desc: "A domicilio. Nuestro equipo va a donde estés, con todo el equipamiento profesional.",
  },
  {
    num: "04",
    title: "Evolucionamos",
    desc: "Seguimiento continuo con health coaching y nuestra plataforma de IA.",
    last: true,
  },
];

export default function Process() {
  return (
    <section id="proceso" style={{ padding: "100px 40px", background: "var(--wh)" }}>
      <svg
        className="leaf"
        style={{ bottom: 40, left: 30 }}
        width="60"
        height="100"
        viewBox="0 0 60 100"
      >
        <path
          d="M30,100 C29,60 12,35 17,10 C18,4 25,0 30,0"
          fill="none"
          stroke="var(--s)"
          strokeWidth="1"
        />
        <path
          d="M30,55 C22,47 16,45 10,47"
          fill="none"
          stroke="var(--s)"
          strokeWidth=".7"
        />
      </svg>

      <FadeIn style={{ textAlign: "center", marginBottom: 48 }}>
        <p
          style={{
            fontSize: 11,
            letterSpacing: 5,
            color: "var(--s)",
            fontStyle: "italic",
            marginBottom: 6,
          }}
        >
          el camino
        </p>
        <h2 style={{ fontSize: 32, fontWeight: 400 }}>¿Cómo funciona?</h2>
      </FadeIn>

      <div style={{ maxWidth: 660, margin: "0 auto" }}>
        {steps.map((step) => (
          <FadeIn
            key={step.num}
            style={{
              display: "flex",
              gap: 20,
              alignItems: "flex-start",
              padding: "22px 0",
              borderBottom: step.last ? "none" : "1px solid rgba(212,201,181,.4)",
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: "50%",
                background: "rgba(92,122,90,.1)",
                border: "1px solid rgba(92,122,90,.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: 14, color: "var(--s)" }}>{step.num}</span>
            </div>
            <div>
              <h4
                style={{
                  fontSize: 16,
                  fontWeight: 500,
                  fontStyle: "italic",
                  marginBottom: 4,
                }}
              >
                {step.title}
              </h4>
              <p style={{ fontSize: 14, color: "var(--tl)", lineHeight: 1.7 }}>
                {step.desc}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn style={{ textAlign: "center", marginTop: 40 }}>
        <a
          href={WA_START}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-dark"
        >
          Empezar ahora
        </a>
      </FadeIn>
    </section>
  );
}
