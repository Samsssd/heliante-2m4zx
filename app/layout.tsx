import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Heliante — Compléments alimentaires et recettes healthy au quotidien",
  description: "Heliante réunit une gamme de compléments alimentaires simples et un journal de recettes healthy, pensés pour le bien-être de tous au quotidien.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
