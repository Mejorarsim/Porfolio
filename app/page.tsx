import "./console.css"
import { HeroSection } from "@/components/hero-section"
import { PlatformSection } from "@/components/platform-section"
import { AboutSection } from "@/components/about-section"
import { SkillsSection } from "@/components/skills-section"
import { ExperienceSection } from "@/components/experience-section"
import { AiSection } from "@/components/ai-section"
import { ProjectsSection } from "@/components/projects-section"
import { CreatorSection } from "@/components/creator-section"
import { ContactSection } from "@/components/contact-section"
import { Navigation } from "@/components/navigation"
import { PageFx } from "@/components/page-fx"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <PageFx />
      <Navigation />
      <HeroSection />
      <PlatformSection />
      <ExperienceSection />
      <AiSection />
      <ProjectsSection />
      <SkillsSection />
      <AboutSection />
      <CreatorSection />
      <ContactSection />
      <footer className="bg-foreground">
        <div className="max-w-6xl mx-auto px-6 py-8 font-mono text-[12px] leading-4 text-white">Simran Garg, Birmingham, UK</div>
      </footer>
    </main>
  )
}
