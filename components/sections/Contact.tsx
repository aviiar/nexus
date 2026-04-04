import FadeIn from "@/components/FadeIn";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const WA_URL =
  "https://wa.me/5491100000000?text=Hola!%20Quiero%20saber%20m%C3%A1s%20sobre%20NEXUS";

export default function Contact() {
  return (
    <section
      id="contacto"
      style={{
        padding: "100px 40px",
        background: "linear-gradient(180deg,var(--cr),var(--ln))",
        textAlign: "center",
      }}
    >
      <svg
        className="leaf"
        style={{ top: 20, left: 40 }}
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
      <svg
        className="leaf"
        style={{ bottom: 20, right: 40, transform: "scaleX(-1)" }}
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

      <FadeIn>
        <p
          style={{
            fontSize: 11,
            letterSpacing: 5,
            color: "var(--s)",
            fontStyle: "italic",
            marginBottom: 6,
          }}
        >
          contacto
        </p>
        <h2 style={{ fontSize: 32, fontWeight: 400, marginBottom: 12 }}>
          Volvé a lo esencial.
        </h2>
        <p
          style={{
            fontSize: 15,
            color: "var(--tl)",
            lineHeight: 1.8,
            maxWidth: 460,
            margin: "0 auto 40px",
          }}
        >
          Tu primera asesoría es gratuita. Contanos qué estás buscando y
          diseñamos juntos el protocolo ideal para vos.
        </p>
      </FadeIn>

      <FadeIn
        style={{
          display: "flex",
          gap: 16,
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: 40,
        }}
      >
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-wa"
        >
          <WhatsAppIcon size={20} />
          Escribinos por WhatsApp
        </a>
        <a href="mailto:contacto@nexuswellness.com" className="btn btn-outline">
          ✉ Envianos un email
        </a>
      </FadeIn>

      <FadeIn
        style={{
          display: "flex",
          gap: 32,
          justifyContent: "center",
          marginBottom: 32,
          flexWrap: "wrap",
        }}
      >
        {[
          { icon: "📍", text: "Buenos Aires, Argentina" },
          { icon: "🕐", text: "Lun a Sáb · 8 a 20hs" },
          { icon: "🏠", text: "Servicio a domicilio" },
        ].map((item) => (
          <div
            key={item.text}
            style={{ display: "flex", alignItems: "center", gap: 8 }}
          >
            <span style={{ fontSize: 16 }}>{item.icon}</span>
            <span style={{ fontSize: 12, color: "var(--tl)" }}>{item.text}</span>
          </div>
        ))}
      </FadeIn>

      <FadeIn
        style={{ display: "flex", gap: 20, justifyContent: "center" }}
      >
        {["instagram", "linkedin", "tiktok"].map((social) => (
          <a
            key={social}
            href="#"
            style={{
              fontSize: 11,
              color: "var(--s)",
              letterSpacing: 2,
              fontStyle: "italic",
              borderBottom: "1px solid rgba(92,122,90,.3)",
              paddingBottom: 2,
            }}
          >
            {social}
          </a>
        ))}
      </FadeIn>
    </section>
  );
}
