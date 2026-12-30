import Image from "next/image";
import { Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Lang } from "@/lib/lang";

const text = {
  en: {
    alt: "Portrait of Basil Al Bader",
    role: "VP, Infrastructure and Core Engineering at TIEC, Paris.",
  },
  fr: {
    alt: "Portrait de Basil Al Bader",
    role: "VP Infrastructure et Core Engineering chez TIEC, Paris.",
  },
};

export default function Hero({ lang }: { lang: Lang }) {
  return (
    <section className="mx-auto max-w-2xl px-6 pt-16 pb-16 md:pt-24">
      <Image
        src="/pro-profile-pic.png"
        alt={text[lang].alt}
        width={96}
        height={96}
        loading="eager"
        className="mb-8 rounded-full"
      />
      <h1 className="mb-4 text-4xl font-semibold tracking-tight md:text-5xl">
        Basil Al Bader
      </h1>
      <p className="mb-8 text-lg text-muted-foreground">
        {text[lang].role}
      </p>
      <div className="flex flex-wrap gap-3">
        <Button variant="outline" asChild>
          <a href="https://github.com/Balbader" target="_blank" rel="noopener noreferrer">
            <Github />
            GitHub
          </a>
        </Button>
        <Button variant="outline" asChild>
          <a href="https://www.linkedin.com/in/basilalba/" target="_blank" rel="noopener noreferrer">
            <Linkedin />
            LinkedIn
          </a>
        </Button>
      </div>
    </section>
  );
}
