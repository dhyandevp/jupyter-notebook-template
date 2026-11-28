import { createFileRoute } from "@tanstack/react-router";
import { BuiltOnRow, Hero, MegaIndex, ProductFrame, StickyNav } from "@/components/landing/top";
import { EmbedSplit, FeatureCarousel, Statement } from "@/components/landing/middle";
import { ClosingAndFooter, FileTree, QuickStart, QuoteAndCrossSell } from "@/components/landing/bottom";
import { ToastProvider } from "@/components/landing/ui";

const TITLE = "JupyterLite Web Integration – In-browser Jupyter with Pyodide";
const DESC = "A lightweight template for embedding in-browser Jupyter notebooks using Pyodide (WebAssembly) and Cloudflare Pages.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
  }),
  component: Index,
});

function Index() {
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
