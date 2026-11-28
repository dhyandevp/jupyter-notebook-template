"use client";

import { BuiltOnRow, Hero, MegaIndex, ProductFrame, StickyNav } from "@/components/landing/top";
import { EmbedSplit, FeatureCarousel, Statement } from "@/components/landing/middle";
import { ClosingAndFooter, FileTree, QuickStart, QuoteAndCrossSell } from "@/components/landing/bottom";
import { ToastProvider } from "@/components/landing/ui";

export default function HomePage() {
  return (
    <ToastProvider>
      <StickyNav />
      <main>
        <Hero />
        <ProductFrame />
        <MegaIndex />
        <BuiltOnRow />
        <Statement />
        <FeatureCarousel />
        <EmbedSplit />
        <QuickStart />
        <FileTree />
        <QuoteAndCrossSell />
      </main>
      <ClosingAndFooter />
    </ToastProvider>
  );
}
