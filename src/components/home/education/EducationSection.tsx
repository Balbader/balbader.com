import type { Lang } from "@/lib/lang";

const schools = {
  en: [
    {
      name: "42 Paris",
      degree: "Master’s degree, Computer Science",
      dates: "2022 – 2026",
    },
    {
      name: "The Hacking Project",
      degree: "Full-stack and front-end web development bootcamps",
      dates: "2021",
    },
    {
      name: "Berklee College of Music",
      degree: "Bachelor’s degree, Music Performance",
      dates: "2009 – 2013",
    },
  ],
  fr: [
    {
      name: "42 Paris",
      degree: "Master en informatique",
      dates: "2022 – 2026",
    },
    {
      name: "The Hacking Project",
      degree: "Bootcamps de développement web full stack et front-end",
      dates: "2021",
    },
    {
      name: "Berklee College of Music",
      degree: "Bachelor, interprétation musicale (Music Performance)",
      dates: "2009 – 2013",
    },
  ],
};

const heading = { en: "Education", fr: "Formation" };

export default function EducationSection({ lang }: { lang: Lang }) {
  return (
    <section id="education" className="mx-auto max-w-2xl px-6 py-16">
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">{heading[lang]}</h2>
      <ol className="space-y-6">
        {schools[lang].map((school) => (
          <li key={school.name}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-medium">{school.name}</h3>
              <p className="text-sm text-muted-foreground">{school.dates}</p>
            </div>
            <p className="mt-1 text-muted-foreground">{school.degree}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
