import { Navbar } from "@/components/layout/Navbar";
import {
  HeroSection,
  FeatureCards,
  WorkflowDiagram,
} from "@/components/landing/LandingSections";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <FeatureCards />
        <WorkflowDiagram />
      </main>
      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-7xl px-6 text-center text-sm text-muted-foreground">
          Japan Craft Campaign Localizer — AI-powered localization for traditional craft experiences across Japan
        </div>
      </footer>
    </div>
  );
}
