import { HeroSection } from "@/components/dashboard/hero-section";
import { SubjectsGrid } from "@/components/dashboard/subjects-grid";

export default function DashboardPage() {
  return (
    <div className="flex flex-col items-center justify-start min-h-full pb-20 container">
      <HeroSection />
      
      <div className="w-full mt-4 md:mt-8 z-10 relative">
        <SubjectsGrid />
      </div>
    </div>
  );
}
