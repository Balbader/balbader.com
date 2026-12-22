import { Badge } from "@/components/ui/badge";

const skills = [
  "Energy management",
  "Energy optimisation",
  "Demand flexibility",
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

export default function SkillsAndTechnologySection() {
  return (
    <section id="skills" className="mx-auto max-w-2xl px-6 py-16">
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">Skills</h2>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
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
