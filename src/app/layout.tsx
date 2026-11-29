import type { Metadata } from "next";
import { Fredoka, Fraunces, Nunito } from "next/font/google";
import "./globals.css";
import "./effects.css";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" });

export const metadata: Metadata = {
  title: "Wladi — Every school day, closer",
  description: "A family-first school platform for transport, progress, attendance, and communication.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${fraunces.variable} ${fredoka.variable} scroll-smooth scroll-pt-[100px]`}
    >
      <body className="overflow-x-hidden bg-brand-cream font-sans text-brand-ink">
        {children}
      </body>
    </html>
  );
}
