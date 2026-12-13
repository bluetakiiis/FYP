import { FeatureSection } from "@/components/home/FeatureSection";
import { HeroSection } from "@/components/home/HeroSection";
import { OfflineFirstSection } from "@/components/home/OfflineFirstSection";
import { Footer } from "@/components/navigation/Footer";
import { Navbar } from "@/components/navigation/Navbar";

const navigationItems = [
  { href: "/tutorial", label: "Tutorial" },
  { href: "/history", label: "History" },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Navbar items={navigationItems} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-8 pt-4 sm:px-8 sm:pt-8">
        <HeroSection />
        <FeatureSection />
        <OfflineFirstSection />
      </main>

      <Footer
        tagline="A little more confidence in every growing season."
        disclaimer="For guidance, not a final diagnosis."
      />
    </div>
  );
}
