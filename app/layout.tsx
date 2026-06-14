import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MecanIA · Panel de Control",
  description: "Dashboard de métricas del agente de voz MecanIA",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-bg text-white min-h-screen">{children}</body>
    </html>
  );
}
