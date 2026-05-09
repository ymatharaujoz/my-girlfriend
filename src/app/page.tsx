"use client";

import HeroSection from "@/components/sections/HeroSection";
import LoveQuotesSection from "@/components/sections/LoveQuotesSection";
import VersesSection from "@/components/sections/VersesSection";
import MemoriesSection from "@/components/sections/MemoriesSection";
import ProposalSection from "@/components/sections/ProposalSection";

export default function Home() {
  return (
    <main className="relative">
      <HeroSection />
      <LoveQuotesSection />
      <VersesSection />
      <MemoriesSection />
      <ProposalSection />

      <footer className="py-12 text-center text-sm text-foreground/30 border-t border-white/5">
        <p>Feito com todo o amor do mundo para Gabrielly</p>
      </footer>
    </main>
  );
}
