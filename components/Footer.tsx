export default function Footer() {
  return (
    <footer
      style={{
        padding: "28px 48px",
        background: "var(--f)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 12,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div
          style={{
            width: 22,
            height: 22,
            borderRadius: "50%",
            border: "1px solid rgba(125,155,118,.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{ fontSize: 10, color: "var(--sl)" }}>N</span>
        </div>
        <span style={{ fontSize: 12, color: "var(--cr)", letterSpacing: 3 }}>
          NEXUS
        </span>
        <span
          style={{
            fontSize: 9,
            color: "var(--sp)",
            fontStyle: "italic",
            marginLeft: 4,
          }}
        >
          precision wellness
        </span>
      </div>
      <p style={{ fontSize: 9, color: "var(--sp)" }}>
        © 2026 NEXUS Wellness · Buenos Aires · Madrid
      </p>
    </footer>
  );
}
