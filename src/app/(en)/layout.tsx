import type { Metadata } from "next";
import RootDocument from "@/components/root-document";

export const metadata: Metadata = {
  title: "Basil Al Bader — VP, Infrastructure and Core Engineering at TIEC",
  description:
    "Basil Al Bader leads infrastructure and core engineering at TIEC, The Intelligent Energy Company, in Paris.",
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
