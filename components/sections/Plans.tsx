import FadeIn from "@/components/FadeIn";

type Plan = {
  tag: string;
  tagColor: string;
  title: string;
  duration: string;
  dotColor: string;
  features: string[];
  cta: string;
  ctaColor: string;
  ctaUrl: string;
  featured?: boolean;
};

const plans: Plan[] = [
  {
    tag: "Individual",
    tagColor: "var(--sp)",
    title: "Plan individual",
    duration: "1 sesión",
    dotColor: "var(--sp)",
    features: ["1 suero a elección", "Evaluación inicial", "Sin compromiso"],
    cta: "consultar →",
    ctaColor: "var(--tm)",
    ctaUrl:
      "https://wa.me/5491100000000?text=Hola!%20Me%20interesa%20el%20plan%20Individual",
  },
  {
    tag: "Nexus Mensual",
    tagColor: "var(--f)",
    title: "Plan mensual",
    duration: "1 mes",
    dotColor: "var(--f)",
    features: [
      "Hasta 4 sueros",
      "Consulta médica funcional",
      "Seguimiento",
      "Health coaching",
    ],
    cta: "elegir plan →",
    ctaColor: "var(--f)",
    ctaUrl:
      "https://wa.me/5491100000000?text=Hola!%20Me%20interesa%20el%20plan%20Mensual",
    featured: true,
  },
  {
    tag: "Nexus Trimestral",
    tagColor: "var(--bk)",
    title: "Plan trimestral",
    duration: "3 meses",
    dotColor: "var(--bk)",
    features: [
      "Hasta 12 sueros",
      "3 consultas médicas",
      "PIC x2",
      "Health coaching",
      "Plataforma IA",
      "Prioridad domicilio",
    ],
    cta: "consultar →",
    ctaColor: "var(--tm)",
    ctaUrl:
      "https://wa.me/5491100000000?text=Hola!%20Me%20interesa%20el%20plan%20Trimestral",
  },
];

function Dot({ color }: { color: string }) {
  return (
    <div
      style={{
        width: 5,
        height: 5,
        borderRadius: "50%",
        background: color,
        opacity: 0.6,
        flexShrink: 0,
      }}
    />
  );
}

export default function Plans() {
  return (
    <section
      id="planes"
      style={{ padding: "100px 40px", background: "var(--cr)" }}
    >
      <svg
        className="leaf"
        style={{ top: 30, right: 50, transform: "scaleX(-1)" }}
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
          membresías
        </p>
        <h2 style={{ fontSize: 32, fontWeight: 400 }}>Crecé a tu ritmo.</h2>
      </FadeIn>

      <div
        className="three-col"
        style={{
          display: "flex",
          gap: 24,
          maxWidth: 880,
          margin: "0 auto",
          alignItems: "center",
        }}
      >
        {plans.map((plan) => (
          <FadeIn
            key={plan.tag}
            className="card"
            style={{
              flex: 1,
              borderColor: plan.featured
                ? "rgba(92,122,90,.4)"
                : undefined,
            }}
          >
            {plan.featured && (
              <div
                className="card-bar"
                style={{
                  background: "linear-gradient(90deg,var(--s),var(--sl))",
                }}
              />
            )}
            <p
              style={{
                fontSize: 10,
                letterSpacing: 3,
                color: plan.tagColor,
                fontStyle: "italic",
                marginBottom: 4,
              }}
            >
              {plan.tag}
            </p>
            <h3 style={{ fontSize: 18, fontWeight: 400, marginBottom: 2 }}>
              {plan.title}
            </h3>
            <p
              style={{
                fontSize: 12,
                color: "var(--tm)",
                marginBottom: 16,
              }}
            >
              {plan.duration}
            </p>
            {plan.features.map((f) => (
              <div
                key={f}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 7,
                }}
              >
                <Dot color={plan.dotColor} />
                <span style={{ fontSize: 12, color: "var(--tl)" }}>{f}</span>
              </div>
            ))}
            <a
              href={plan.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "block",
                marginTop: 16,
                padding: "10px 0",
                borderTop: "1px solid rgba(212,201,181,.3)",
                textAlign: "center",
                color: plan.ctaColor,
                fontSize: 11,
                letterSpacing: 2,
                fontStyle: "italic",
              }}
            >
              {plan.cta}
            </a>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
