import { Navbar } from "@/components/layout/Navbar";
import {
  FeatureCards,
  Footer,
  HeroSection,
  WorkflowDiagram,
} from "@/components/landing/LandingSections";

export default function HomePage() {
  return (
    <div className="min-h-full w-full bg-canvas">
      <Navbar />
      <main>
        <HeroSection />
        <FeatureCards />
        <WorkflowDiagram />
      </main>
      <Footer />
    </div>
  );
}
