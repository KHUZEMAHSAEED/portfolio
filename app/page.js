import { CORE_SKILLS, PROFILE, RECOMMENDATIONS, SKILLS } from "@/data/portfolioData";
import PageShell from "@/components/PageShell";
import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import Systems from "@/components/Systems";
import Services from "@/components/Services";
import Capabilities from "@/components/Capabilities";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <SelectedWork />
      <Systems />
      <Services />
      <Capabilities skills={SKILLS} primary={CORE_SKILLS} />
      <ExperienceTimeline />
      <Testimonials
        items={RECOMMENDATIONS}
        linkedin={PROFILE.linkedin}
        linkedinCount={PROFILE.linkedinRecommendations}
      />
      <About />
      <FAQ />
    </PageShell>
  );
}
