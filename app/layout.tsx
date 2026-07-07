import type { Metadata } from "next";
import { Great_Vibes, Jost } from "next/font/google";
import "./globals.css";

const jost = Jost({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "SK Beauté — Épilation au fil, cire, manucure & beauté des pieds",
  description:
    "SK Beauté est un institut spécialisé dans l'épilation au fil et à la cire chaude traditionnelle, ainsi que dans la beauté des mains et des pieds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${jost.variable} ${greatVibes.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-white text-ink font-normal">
        {children}
      </body>
    </html>
  );
}
