import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";
import { languageUrls } from "@/lib/lang";

export const metadata: Metadata = {
  alternates: { canonical: languageUrls.fr, languages: languageUrls },
};

export default function FrenchHome() {
  return <HomePage lang="fr" />;
}
