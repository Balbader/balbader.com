import Hero from "@/components/home/hero/Hero";
import AboutSection from "@/components/home/about/AboutSection";
import ExperienceSection from "@/components/home/experience/ExperienceSection";
import EducationSection from "@/components/home/education/EducationSection";
import SkillsAndTechnologySection from "@/components/home/skills/SkillsAndTechnologySection";
import Footer from "@/components/navigation/Footer";
import Header from "@/components/navigation/Header";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <SkillsAndTechnologySection />
        <EducationSection />
      </main>
      <Footer />
    </div>
  );
}
