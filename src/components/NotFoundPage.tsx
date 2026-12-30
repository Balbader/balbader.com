import Link from "next/link";
import type { Lang } from "@/lib/lang";

const text = {
  en: {
    title: "Page not found",
    body: "There is nothing at this address.",
    back: "Back to the home page",
    home: "/",
  },
  fr: {
    title: "Page introuvable",
    body: "Il n’y a rien à cette adresse.",
    back: "Retour à la page d’accueil",
    home: "/fr",
  },
};

export default function NotFoundPage({ lang }: { lang: Lang }) {
  const t = text[lang];
  return (
    <main className="mx-auto max-w-2xl px-6 py-24">
      <h1 className="mb-4 text-4xl font-semibold tracking-tight">{t.title}</h1>
      <p className="mb-8 text-lg text-muted-foreground">{t.body}</p>
      <Link href={t.home} className="underline underline-offset-4">
        {t.back}
      </Link>
    </main>
  );
}
