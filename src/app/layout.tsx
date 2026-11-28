import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../styles.css";

const TITLE = "JupyterLite Web Integration – In-browser Jupyter with Pyodide";
const DESC = "A lightweight template for embedding in-browser Jupyter notebooks using Pyodide (WebAssembly) and Cloudflare Pages.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://jupyter.dhyandev.sbs"),
  title: {
    default: TITLE,
    template: "%s | Jupyter in Browser",
  },
  description: DESC,
  authors: [{ name: "Dhyan Dev", url: "https://dhyandev.sbs" }],
  creator: "Dhyan Dev",
  publisher: "Dhyan Dev",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: "https://jupyter.dhyandev.sbs",
    siteName: "JupyterLite Web Integration",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
