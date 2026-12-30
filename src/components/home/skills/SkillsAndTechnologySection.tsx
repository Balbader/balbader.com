import { Badge } from "@/components/ui/badge";
import type { Lang } from "@/lib/lang";

const energySkills = {
  en: ["Energy management", "Energy optimisation", "Demand flexibility"],
  fr: ["Gestion énergétique", "Optimisation énergétique", "Flexibilité de la demande"],
};

// Same name in both languages.
const sharedSkills = [
  "TURPE",
  "ISO 27001",
  "Mastra.ai",
  "Next.js",
  "React",
  "TanStack",
  "TypeScript",
  "Python",
  "Node.js",
  "PostgreSQL",
  "Docker",
  "Google Cloud",
  "Solana",
];

const heading = { en: "Skills", fr: "Compétences" };

export default function SkillsAndTechnologySection({ lang }: { lang: Lang }) {
  return (
    <section id="skills" className="mx-auto max-w-2xl px-6 py-16">
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">{heading[lang]}</h2>
      <ul className="flex flex-wrap gap-2">
        {[...energySkills[lang], ...sharedSkills].map((skill) => (
          <li key={skill}>
            <Badge variant="secondary" className="px-3 py-1 text-sm">
              {skill}
            </Badge>
          </li>
        ))}
      </ul>
    </section>
  );
}
