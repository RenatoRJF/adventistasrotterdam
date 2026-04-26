import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adventistas Rotterdam | Comunidade de Língua Portuguesa",
  description:
    "Comunidade Adventista do Sétimo Dia de língua portuguesa em Rotterdam, Holanda. Estudos bíblicos, cultos aos sábados e uma comunidade acolhedora.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} antialiased`}>
      <body className="min-h-full flex flex-col selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
