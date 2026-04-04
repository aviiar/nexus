import FadeIn from "@/components/FadeIn";

export default function Quote({
  text,
  highlight,
  highlightItalic = false,
  bg = "var(--f)",
  textColor = "var(--cr)",
  highlightColor = "var(--sl)",
}: {
  text: string;
  highlight?: string;
  highlightItalic?: boolean;
  bg?: string;
  textColor?: string;
  highlightColor?: string;
}) {
  const parts = highlight ? text.split(highlight) : [text];

  return (
    <section style={{ padding: "80px 40px", background: bg, textAlign: "center" }}>
      <FadeIn>
        <p
          style={{
            fontSize: 24,
            color: textColor,
            fontStyle: "italic",
            lineHeight: 1.7,
            maxWidth: 600,
            margin: "0 auto",
            fontWeight: 400,
          }}
        >
          {highlight ? (
            <>
              {parts[0]}
              <span style={{ color: highlightColor, fontStyle: highlightItalic ? "italic" : undefined }}>{highlight}</span>
              {parts[1]}
            </>
          ) : (
            text
          )}
        </p>
      </FadeIn>
    </section>
  );
}
