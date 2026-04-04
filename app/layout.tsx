import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import "./globals.css";

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-garamond",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEXUS — Precision Wellness",
  description:
    "Sueros intravenosos personalizados con medicina funcional de precisión. A domicilio. Sin atajos.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={ebGaramond.variable}>
      <body>{children}</body>
    </html>
  );
}
