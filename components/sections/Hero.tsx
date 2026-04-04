import FadeIn from "@/components/FadeIn";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const WA_URL =
  "https://wa.me/5491100000000?text=Hola!%20Quiero%20saber%20m%C3%A1s%20sobre%20NEXUS";

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "120px 40px 80px",
        background:
          "linear-gradient(180deg,var(--cr),var(--cr2) 70%,var(--ln))",
      }}
    >
      {/* Decorative leaves */}
      <svg
        className="leaf"
        style={{ top: 40, left: 40 }}
        width="70"
        height="130"
        viewBox="0 0 70 130"
      >
        <path
          d="M35,130 C34,80 15,50 20,18 C22,8 30,2 35,0"
          fill="none"
          stroke="var(--s)"
          strokeWidth="1.2"
        />
        <path
          d="M35,70 C25,60 18,58 12,60"
          fill="none"
          stroke="var(--s)"
          strokeWidth=".8"
        />
        <path
          d="M35,45 C44,37 50,36 56,38"
          fill="none"
          stroke="var(--s)"
          strokeWidth=".8"
        />
      </svg>
      <svg
        className="leaf"
        style={{ bottom: 60, right: 40, transform: "scaleX(-1)" }}
        width="60"
        height="110"
        viewBox="0 0 60 110"
      >
        <path
          d="M30,110 C29,65 12,40 17,12 C18,5 25,0 30,0"
          fill="none"
          stroke="var(--s)"
          strokeWidth="1"
        />
        <path
          d="M30,60 C22,52 16,50 10,52"
          fill="none"
          stroke="var(--s)"
          strokeWidth=".7"
        />
      </svg>

      {/* Background circles */}
      <div
        style={{
          position: "absolute",
          top: -80,
          right: -80,
          width: 280,
          height: 280,
          borderRadius: "50%",
          background: "var(--s)",
          opacity: 0.03,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -60,
          left: -60,
          width: 220,
          height: 220,
          borderRadius: "50%",
          background: "var(--wd)",
          opacity: 0.03,
        }}
      />

      {/* Logo icon */}
      <FadeIn>
        <svg
          viewBox="0 0 80 80"
          width="60"
          height="60"
          className="animate-float"
        >
          <path
            d="M40,2 C18,1 1,17 2,40 C3,63 20,78 40,78 C60,78 77,63 78,40 C79,17 62,1 40,2Z"
            fill="none"
            stroke="var(--s)"
            strokeWidth="1.5"
            opacity=".6"
          />
          <path
            d="M40,18 C34,30 26,40 26,50 C26,58 32,64 40,64 C48,64 54,58 54,50 C54,40 46,30 40,18Z"
            fill="var(--s)"
            opacity=".5"
          />
        </svg>
      </FadeIn>

      <FadeIn>
        <h1
          className="hero-title"
          style={{
            fontSize: 52,
            fontWeight: 400,
            letterSpacing: 14,
            color: "var(--tx)",
            margin: "16px 0 0",
          }}
        >
          NEXUS
        </h1>
      </FadeIn>

      <FadeIn>
        <svg
          width="100"
          height="6"
          viewBox="0 0 100 6"
          style={{ margin: "8px 0" }}
        >
          <path
            d="M0,3 C20,1 40,5 50,3 C60,1 80,5 100,3"
            fill="none"
            stroke="var(--s)"
            strokeWidth="1"
            opacity=".5"
          />
        </svg>
      </FadeIn>

      <FadeIn>
        <p
          style={{
            fontSize: 14,
            letterSpacing: 5,
            color: "var(--s)",
            fontStyle: "italic",
            marginBottom: 32,
          }}
        >
          precision wellness
        </p>
      </FadeIn>

      <FadeIn>
        <h2
          style={{
            fontSize: 26,
            fontWeight: 400,
            color: "var(--tx)",
            lineHeight: 1.6,
            maxWidth: 580,
            marginBottom: 12,
          }}
        >
          Tu cuerpo es tu primer activo estratégico.
        </h2>
      </FadeIn>

      <FadeIn>
        <p
          style={{
            fontSize: 15,
            color: "var(--tl)",
            lineHeight: 1.8,
            maxWidth: 480,
            marginBottom: 40,
          }}
        >
          Sueros intravenosos personalizados con medicina funcional de
          precisión. A domicilio. Sin atajos.
        </p>
      </FadeIn>

      <FadeIn>
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-dark"
        >
          <WhatsAppIcon size={18} />
          Agendar asesoría gratuita
        </a>
      </FadeIn>

      <FadeIn>
        <p
          style={{
            fontSize: 11,
            color: "var(--tm)",
            marginTop: 16,
            fontStyle: "italic",
          }}
        >
          Primera consulta sin cargo · 100% personalizado
        </p>
      </FadeIn>
    </section>
  );
}
