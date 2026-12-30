import type { Metadata } from "next";
import RootDocument from "@/components/root-document";

export const metadata: Metadata = {
  title: "Basil Al Bader — VP Infrastructure et Core Engineering chez TIEC",
  description:
    "Basil Al Bader dirige l’infrastructure et le core engineering chez TIEC, The Intelligent Energy Company, à Paris.",
};

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="fr">{children}</RootDocument>;
}
