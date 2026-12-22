const jobs = [
  {
    title: "VP, Infrastructure and Core Engineering",
    org: "TIEC",
    dates: "Sep 2026 – Present",
    summary:
      "Own the platform behind TIEC’s energy AI: Google Cloud infrastructure, multi-tenant architecture, identity, data model, CI/CD and the ISO 27001 path. Final reviewer for what reaches production.",
  },
  {
    title: "Chief Technology Officer",
    org: "Serotonyn",
    dates: "Feb 2026 – Sep 2026",
    summary:
      "Led the design and engineering of an AI-driven preventive health platform: a contextual agent that suggests small nutrition, sleep and activity actions.",
  },
  {
    title: "Entrepreneur in Residence",
    org: "Le Lab RH",
    dates: "Feb 2026 – Sep 2026",
    summary: "HR tech startup programme at Station F.",
  },
  {
    title: "Entrepreneur in Residence",
    org: "Pioneers",
    dates: "Nov 2025 – Feb 2026",
    summary: "First cohort of the Pioneers AI Lab at Station F, building and testing AI products.",
  },
  {
    title: "Full Stack Engineer (internship)",
    org: "Safeout",
    dates: "Nov 2024 – Jun 2025",
    summary:
      "Built decentralized apps joining web2 and web3: React and Next.js front ends, server APIs on blockchain nodes, wallet and signature security.",
  },
  {
    title: "Tutor (apprenticeship)",
    org: "42 Paris",
    dates: "Jan 2024 – Nov 2024",
    summary: "Mentored students on coding projects, debugging and problem solving.",
  },
  {
    title: "CEO and Co-founder",
    org: "Chords.io",
    dates: "Sep 2016 – Sep 2019",
    summary:
      "Ethical music streaming for independent artists, where fans earn a share of the revenue. Boston.",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-2xl px-6 py-16">
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">Experience</h2>
      <ol className="space-y-8">
        {jobs.map((job) => (
          <li key={`${job.org}-${job.dates}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-medium">
                {job.title} · {job.org}
              </h3>
              <p className="text-sm text-muted-foreground">{job.dates}</p>
            </div>
            <p className="mt-1 leading-relaxed text-muted-foreground">{job.summary}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
