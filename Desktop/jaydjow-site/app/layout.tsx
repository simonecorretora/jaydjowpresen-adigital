import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JAYDJOW — Presença Digital Premium",
  description: "Transformamos empresas em marcas profissionais na internet.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Playfair+Display:ital,wght@0,400;1,400&family=DM+Sans:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ margin: 0, padding: 0, background: "#0D0D0D" }}>
        {children}
      </body>
    </html>
  );
}
