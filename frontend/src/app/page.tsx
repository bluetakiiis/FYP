import { FeatureSection } from "@/components/home/FeatureSection";
import { HeroSection } from "@/components/home/HeroSection";
import { OfflineFirstSection } from "@/components/home/OfflineFirstSection";
import { Footer } from "@/components/navigation/Footer";
import { Navbar } from "@/components/navigation/Navbar";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-12 sm:px-8">
        <HeroSection />
        <FeatureSection />
        <OfflineFirstSection />
      </main>

      <Footer />
    </div>
  );
}
