"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const WA_URL =
  "https://wa.me/5491100000000?text=Hola!%20Quiero%20saber%20m%C3%A1s%20sobre%20NEXUS";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="nav-logo">
        <div className="nav-logo-icon">
          <span>N</span>
        </div>
        <span className="nav-logo-text">NEXUS</span>
      </div>
      <div className="nav-links">
        <Link href="#protocolos">protocolos</Link>
        <Link href="#proceso">proceso</Link>
        <Link href="#planes">planes</Link>
        <Link href="#contacto">contacto</Link>
        <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="nav-cta">
          reservar
        </a>
      </div>
    </nav>
  );
}
