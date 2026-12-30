import Hero from "@/components/home/hero/Hero";
import AboutSection from "@/components/home/about/AboutSection";
import ExperienceSection from "@/components/home/experience/ExperienceSection";
import EducationSection from "@/components/home/education/EducationSection";
import SkillsAndTechnologySection from "@/components/home/skills/SkillsAndTechnologySection";
import Footer from "@/components/navigation/Footer";
import Header from "@/components/navigation/Header";
import type { Lang } from "@/lib/lang";

export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <div className="min-h-screen bg-background">
      <Header lang={lang} />
      <main>
        <Hero lang={lang} />
        <AboutSection lang={lang} />
        <ExperienceSection lang={lang} />
        <SkillsAndTechnologySection lang={lang} />
        <EducationSection lang={lang} />
      </main>
      <Footer />
    </div>
  );
}
