import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { BootScreen } from "@/components/BootScreen";
import { PowerGridBackground } from "@/components/PowerGridBackground";
import { ControlPanelNav } from "@/components/ControlPanelNav";
import { HeroDashboard } from "@/components/sections/HeroDashboard";
import { SystemsSection } from "@/components/sections/SystemsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsMatrix } from "@/components/sections/SkillsMatrix";
import { EducationSection } from "@/components/sections/EducationSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SystemFooter } from "@/components/SystemFooter";

const Index = () => {
  const [booted, setBooted] = useState(false);

  return (
    <div className="min-h-screen text-foreground">
      <PowerGridBackground />

      <AnimatePresence>
        {!booted && <BootScreen key="boot" onDone={() => setBooted(true)} />}
      </AnimatePresence>

      <ControlPanelNav />

      <main className="lg:pl-64">
        <HeroDashboard />
        <SystemsSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsMatrix />
        <EducationSection />
        <CertificationsSection />
        <ContactSection />
        <SystemFooter />
      </main>
    </div>
  );
};

export default Index;

