import FadeIn from "@/components/FadeIn";

export default function DataFact() {
  return (
    <section
      style={{
        padding: "60px 40px",
        background:
          "linear-gradient(135deg,rgba(92,122,90,.08),rgba(160,135,108,.06))",
        textAlign: "center",
      }}
    >
      <FadeIn>
        <p
          style={{
            fontSize: 13,
            color: "var(--s)",
            fontStyle: "italic",
            marginBottom: 4,
          }}
        >
          ¿sabías que?
        </p>
      </FadeIn>
      <FadeIn>
        <p
          style={{
            fontSize: 22,
            fontWeight: 400,
            maxWidth: 560,
            margin: "0 auto",
            lineHeight: 1.5,
          }}
        >
          La vía intravenosa logra{" "}
          <span style={{ color: "var(--s)", fontWeight: 500 }}>100%</span> de
          biodisponibilidad vs.{" "}
          <span style={{ color: "var(--tm)" }}>20% oral</span>
        </p>
      </FadeIn>
    </section>
  );
}
