const schools = [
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
];

export default function EducationSection() {
  return (
    <section id="education" className="mx-auto max-w-2xl px-6 py-16">
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">Education</h2>
      <ol className="space-y-6">
        {schools.map((school) => (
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
