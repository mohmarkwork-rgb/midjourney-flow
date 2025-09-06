import { HeroSection } from "@/components/HeroSection";
import { BeginnerGuide } from "@/components/BeginnerGuide";
import { ConnectionCards } from "@/components/ConnectionCards";
import { WorkflowSteps } from "@/components/WorkflowSteps";
import { ProcessingQueue } from "@/components/ProcessingQueue";
import { FeaturesShowcase } from "@/components/FeaturesShowcase";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <BeginnerGuide />
      <ConnectionCards />
      <WorkflowSteps />
      <ProcessingQueue />
      <FeaturesShowcase />
    </div>
  );
};

export default Index;