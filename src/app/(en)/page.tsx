import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";
import { languageUrls } from "@/lib/lang";

export const metadata: Metadata = {
  alternates: { canonical: languageUrls.en, languages: languageUrls },
};

export default function EnglishHome() {
  return <HomePage lang="en" />;
}
