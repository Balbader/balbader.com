import type { Lang } from "@/lib/lang";

const text = {
  en: {
    heading: "About",
    paragraphs: [
      "Currently officiating as VP, Infrastructure and Core Engineering at TIEC, The Intelligent Energy Company, in Paris. I'm responsible for the long-term soundness of the platform through which we bring artificial intelligence to the energy industry: helping commercial and industrial sites understand, simulate and reduce their energy costs.",
      "Before that I was CTO of Serotonyn, an AI-driven preventive health platform, and an entrepreneur in residence at Station F.",
      "I came to software from music. I studied jazz performance at Berklee, co-founded the music streaming startup Chords.io in Boston, then retrained as an engineer at The Hacking Project and 42 Paris.",
    ],
  },
  fr: {
    heading: "À propos",
    paragraphs: [
      "J'officie actuellement en tant que VP, Infrastructure et Core Engineering chez TIEC (The Intelligent Energy Company), à Paris. Je veille à la solidité à long terme de notre plateforme, qui met l’intelligence artificielle au service du secteur de l’énergie\u00a0: elle aide les sites tertiaires et industriels à comprendre, à simuler et à réduire leurs coûts énergétiques.",
      "Auparavant, j’ai été CTO de Serotonyn, une plateforme de santé préventive fondée sur l’IA, et entrepreneur en résidence à Station F.",
      "Je suis venu au logiciel par la musique. Après des études de jazz à Berklee, j’ai cofondé à Boston Chords.io, une start-up de streaming musical, puis je me suis reconverti dans l’ingénierie logicielle en me formant à The Hacking Project et à 42 Paris.",
    ],
  },
};

export default function AboutSection({ lang }: { lang: Lang }) {
  const { heading, paragraphs } = text[lang];
  return (
    <section id="about" className="mx-auto max-w-2xl px-6 py-16">
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">{heading}</h2>
      <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
