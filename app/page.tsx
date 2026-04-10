import { Navbar } from "@/components/navbar";
import { Intro } from "@/components/intro";
import { ArchitectureSection } from "@/components/architecture-section";
import { Projects } from "@/components/projects";
import { ExpertiseSection } from "@/components/expertise-section";
import { ExperienceSection } from "@/components/experience-section";
import { ProcessMethodologySection } from "@/components/process-methodology-section";
import { EducationSection } from "@/components/education-section";
import { ContactTransition } from "@/components/contact-transition";
import { ContactSection } from "@/components/contact-section";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Intro />
        <ArchitectureSection />
        <Projects />
        <ExpertiseSection />
        <ExperienceSection />
        <ProcessMethodologySection />
        <EducationSection />
        <ContactTransition />
        <ContactSection />
      </main>
    </>
  );
}
