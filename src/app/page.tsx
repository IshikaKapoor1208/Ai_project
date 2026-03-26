import { GlobeFooter } from "@/components/sections/GlobeFooter";
import { HeroScroll } from "@/components/sections/HeroScroll";
import { PlaneMorph } from "@/components/sections/PlaneMorph";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/ui/Navbar";

export default function HomePage() {
  return (
    <main className="relative bg-ink text-frost">
      <Navbar />
      <CustomCursor />
      <HeroScroll />
      <PlaneMorph />
      <GlobeFooter />
    </main>
  );
}
