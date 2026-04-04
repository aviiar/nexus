import FadeIn from "@/components/FadeIn";

const WA_CUAL =
  "https://wa.me/5491100000000?text=Hola!%20Quiero%20saber%20cu%C3%A1l%20protocolo%20es%20para%20m%C3%AD";

type Protocol = {
  tag: string;
  tagColor: string;
  emoji: string;
  title: string;
  description: string;
  barGradient: string;
  dotColor: string;
  components: string[];
};

const protocols: Protocol[] = [
  {
    tag: "Recovery",
    tagColor: "var(--s)",
    emoji: "💧",
    title: "Restauración natural",
    description:
      "Hidratación profunda, electrolitos, vitaminas y antioxidantes. Para fatiga, estrés, jet lag o después de una noche intensa.",
    barGradient: "linear-gradient(90deg,rgba(92,122,90,.5),transparent)",
    dotColor: "var(--s)",
    components: ["Vitamina C + B12", "Glutatión", "Magnesio + Zinc", "NAC"],
  },
  {
    tag: "Sport",
    tagColor: "#6B8F65",
    emoji: "🌿",
    title: "Performance consciente",
    description:
      "Protocolo para deportistas. Recuperación muscular acelerada, reposición de aminoácidos, reducción de ácido láctico.",
    barGradient: "linear-gradient(90deg,rgba(107,143,101,.5),transparent)",
    dotColor: "#6B8F65",
    components: ["Arginina + Taurina", "L-Carnitina", "Complejo B", "Selenio + NAD+"],
  },
  {
    tag: "Anti-Age",
    tagColor: "var(--wd)",
    emoji: "🍂",
    title: "Longevidad orgánica",
    description:
      "Regeneración celular profunda. Combatimos el envejecimiento desde la raíz con los compuestos más avanzados.",
    barGradient: "linear-gradient(90deg,rgba(160,135,108,.5),transparent)",
    dotColor: "var(--wd)",
    components: ["NAD+ IV", "Glutatión", "Metionina", "Azul de Metileno"],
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

export default function Protocols() {
  return (
    <section id="protocolos" style={{ padding: "100px 40px", background: "var(--cr)" }}>
      <svg
        className="leaf"
        style={{ top: 20, right: 50 }}
        width="60"
        height="110"
        viewBox="0 0 70 120"
      >
        <path
          d="M35,120 C34,70 15,45 20,15 C22,6 30,1 35,0"
          fill="none"
          stroke="var(--s)"
          strokeWidth="1.2"
        />
        <path
          d="M35,60 C25,50 18,48 12,50"
          fill="none"
          stroke="var(--s)"
          strokeWidth=".8"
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
          protocolos
        </p>
        <h2 style={{ fontSize: 32, fontWeight: 400 }}>Tres caminos, un equilibrio.</h2>
      </FadeIn>

      <div
        className="three-col"
        style={{ display: "flex", gap: 24, maxWidth: 960, margin: "0 auto" }}
      >
        {protocols.map((p) => (
          <FadeIn
            key={p.tag}
            className="card"
            style={{ flex: 1, display: "flex", flexDirection: "column" }}
          >
            <div className="card-bar" style={{ background: p.barGradient }} />
            <span style={{ fontSize: 32, marginBottom: 8 }}>{p.emoji}</span>
            <p
              style={{
                fontSize: 10,
                letterSpacing: 3,
                color: p.tagColor,
                fontStyle: "italic",
                marginBottom: 2,
              }}
            >
              {p.tag}
            </p>
            <h3 style={{ fontSize: 18, fontWeight: 400, marginBottom: 12 }}>{p.title}</h3>
            <p
              style={{
                fontSize: 13,
                color: "var(--tl)",
                lineHeight: 1.7,
                marginBottom: 16,
                flex: 1,
              }}
            >
              {p.description}
            </p>
            <div style={{ borderTop: "1px solid rgba(212,201,181,.4)", paddingTop: 12 }}>
              <p
                style={{
                  fontSize: 8,
                  letterSpacing: 2,
                  color: "var(--tm)",
                  marginBottom: 6,
                }}
              >
                COMPONENTES
              </p>
              {p.components.map((c) => (
                <div
                  key={c}
                  style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 4 }}
                >
                  <Dot color={p.dotColor} />
                  <span style={{ fontSize: 12, color: "var(--tl)" }}>{c}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn style={{ textAlign: "center", marginTop: 40 }}>
        <a href={WA_CUAL} target="_blank" rel="noopener noreferrer" className="btn btn-light">
          ¿Cuál es para mí? Consultá gratis
        </a>
      </FadeIn>
    </section>
  );
}
