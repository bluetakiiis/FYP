import type { Metadata } from "next";
import { AboutPage } from "@/components/about/AboutPage";
import { Footer } from "@/components/navigation/Footer";
import { Navbar } from "@/components/navigation/Navbar";

export const metadata: Metadata = {
  title: "About LeafLine",
  description:
    "Learn about LeafLine, a confidence-aware plant disease detection project for home gardeners and small-scale growers.",
};

export default function AboutRoute() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Navbar />
      <AboutPage />
      <Footer />
    </div>
  );
}
