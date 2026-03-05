import type { Metadata } from "next";
import { Playfair_Display, Inter, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
});

const montserrat = Montserrat({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "SensualXcape — Encuentra tu escape",
  description: "SensualXcape: plataforma para adultos. Privacidad, control y conexiones auténticas. Acceso solo mayores de dieciocho años.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-theme="dark" className="scroll-smooth">
      <body className={`${playfair.variable} ${inter.variable} ${montserrat.variable} antialiased min-h-screen flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
