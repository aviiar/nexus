import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Quote from "@/components/sections/Quote";
import Protocols from "@/components/sections/Protocols";
import DataFact from "@/components/sections/DataFact";
import Process from "@/components/sections/Process";
import Plans from "@/components/sections/Plans";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Quote
          text='"La salud no se fuerza. Se restaura."'
          highlight="restaura"
        />
        <Protocols />
        <DataFact />
        <Process />
        <Plans />
        <Quote
          text="No ofrecemos atajos. Diseñamos procesos orgánicos que respetan tu biología."
          highlight="procesos orgánicos"
          highlightItalic
          textColor="var(--cr)"
          highlightColor="var(--sl)"
        />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
