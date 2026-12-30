import Link from "next/link";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import type { Lang } from "@/lib/lang";

const text = {
  en: { other: { lang: "fr", href: "/fr", label: "Français" }, toggleTheme: "Toggle theme" },
  fr: { other: { lang: "en", href: "/", label: "English" }, toggleTheme: "Changer de thème" },
};

export default function Header({ lang }: { lang: Lang }) {
  const { other, toggleTheme } = text[lang];
  return (
    <header className="mx-auto flex max-w-2xl justify-end gap-2 px-6 pt-6">
      <Button variant="ghost" asChild>
        <Link href={other.href} hrefLang={other.lang} lang={other.lang}>
          {other.label}
        </Link>
      </Button>
      <ModeToggle label={toggleTheme} />
    </header>
  );
}
