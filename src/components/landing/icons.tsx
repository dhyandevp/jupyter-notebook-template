import type { SVGProps } from "react";
type P = SVGProps<SVGSVGElement>;

export const Logo = (p: P) => (
  <svg viewBox="0 0 44 24" fill="currentColor" aria-hidden {...p}>
    <path d="M0 2h12v14a8 8 0 0 1-8 8H0v-7h3a2 2 0 0 0 2-2V9H0z" />
    <path d="M16 0h9v15h8v9H16z" />
    <path d="M36 0h8v24h-8z" opacity=".9" />
  </svg>
);
export const PythonMark = (p: P) => (
  <svg viewBox="0 0 64 64" aria-hidden {...p}>
    <path fill="#3776AB" d="M31.6 4c-14 0-13.1 6.1-13.1 6.1v6.3h13.3v1.9H13.2S4 17.3 4 31.5s8 13.6 8 13.6h4.8v-6.6s-.3-8 7.9-8h13.2s7.7.1 7.7-7.4V10.8S46.8 4 31.6 4zm-7.4 4.3a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8z" />
    <path fill="#FFD43B" d="M32.4 60c14 0 13.1-6.1 13.1-6.1v-6.3H32.2v-1.9h18.6s9.2 1 9.2-13.2-8-13.6-8-13.6h-4.8v6.6s.3 8-7.9 8H26.1s-7.7-.1-7.7 7.4v12.3S17.2 60 32.4 60zm7.4-4.3a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8z" />
  </svg>
);
export const JupyterMark = (p: P) => (
  <svg viewBox="0 0 64 64" aria-hidden {...p}>
    <path fill="#F37726" d="M32 18c-10 0-18.6-3.3-22-8 2.6 9 11.6 15.5 22 15.5S51.4 19 54 10c-3.4 4.7-12 8-22 8zm0 28c10 0 18.6 3.3 22 8-2.6-9-11.6-15.5-22-15.5S12.6 45 10 54c3.4-4.7 12-8 22-8z" />
    <circle cx="50" cy="8" r="3" fill="#767677" /><circle cx="13" cy="56" r="3.6" fill="#989798" /><circle cx="12" cy="10" r="2" fill="#6F7070" />
  </svg>
);
export const WasmMark = (p: P) => (
  <svg viewBox="0 0 64 64" aria-hidden {...p}>
    <path fill="#654FF0" d="M40 6v1a8 8 0 0 1-16 0V6H6v52h52V6z" />
    <text x="32" y="50" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily="Inter Tight, sans-serif">WA</text>
  </svg>
);
export const GitHubIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z" />
  </svg>
);
export const CloudIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}><path d="M17.5 19H7a5 5 0 0 1-.6-10A6.5 6.5 0 0 1 19 9.5a4.8 4.8 0 0 1-1.5 9.5z" /></svg>
);
export const NetlifyIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}><path d="M12 1 1 12l11 11 11-11zm0 5 6 6-6 6-6-6z" /></svg>
);
export const ArrowRight = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
const line = (d: string) => (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}><path d={d} /></svg>
);
export const SearchIcon = line("M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4");
export const BookmarkIcon = line("M6 3h12v18l-6-4-6 4z");
export const GlobeIcon = line("M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18");
export const BellIcon = line("M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4");
export const ExpandIcon = line("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5");
export const CopyIcon = line("M9 9h11v11H9zM5 15H4V4h11v1");
export const SparkSearch = line("M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM19 19l-4-4M10 7v6M7 10h6");
export const ChevronLeft = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}><path d="m15 18-6-6 6-6" /></svg>
);
export const ChevronRight = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}><path d="m9 18 6-6-6-6" /></svg>
);
export const PauseIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}><path d="M6 5h4v14H6zm8 0h4v14h-4z" /></svg>
);
export const PlayIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}><polygon points="6 4 20 12 6 20 6 4" /></svg>
);
export const CheckIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}><polyline points="20 6 9 17 4 12" /></svg>
);
export const ExternalLinkIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
);


