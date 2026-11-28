import { useEffect, useRef, useState } from "react";
import { BellIcon, BookmarkIcon, ExpandIcon, GitHubIcon, GlobeIcon, JupyterMark, Logo, PlayIcon, PythonMark, SearchIcon, WasmMark } from "./icons";
import { EasterEggLogo } from "./logo-easter-egg";
import { BLOG, Container, DEMO, LINKS, PillLink, PORTFOLIO, REPO, Reveal } from "./ui";

export function StickyNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let ticking = false;
    let prev = window.scrollY > 8;
    setScrolled(prev);

    const on = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const next = window.scrollY > 8;
          if (next !== prev) {
            prev = next;
            setScrolled(next);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`sticky top-0 z-40 h-[68px] bg-background transition-[border-color] duration-200 border-b ${scrolled ? "border-hairline" : "border-transparent"}`}>
      <Container className="flex h-full items-center justify-between">
        <div className="flex items-center gap-8">
          <EasterEggLogo className="h-6 w-11" />
          <nav className="hidden items-center gap-6 text-[15px] font-medium text-ink md:flex">
            <a href="#features" className="hover:opacity-70">Features</a>
            <a href="#embed" className="hover:opacity-70">Embed</a>
            <a href="#quick-start" className="hover:opacity-70">Quick start</a>
            <a href={BLOG} target="_blank" rel="noreferrer" className="hover:opacity-70">Blog</a>
            <a href={LINKS} target="_blank" rel="noreferrer" className="hover:opacity-70">Links</a>
          </nav>
        </div>
        <div className="flex items-center gap-5">
          <a href={REPO} target="_blank" rel="noreferrer" aria-label="GitHub repository" className="hidden text-ink hover:opacity-70 md:block"><GitHubIcon className="size-5" /></a>
          <span className="hidden h-6 w-px bg-hairline md:block" />
          <a href={REPO} target="_blank" rel="noreferrer" className="hidden text-[16px] font-medium text-ink hover:opacity-70 md:block">Star on GitHub</a>
          <div className={`transition-all duration-200 ${scrolled ? "opacity-100" : "pointer-events-none max-md:opacity-100 md:w-0 md:translate-x-2 md:opacity-0"}`}>
            <PillLink href={DEMO}>Open live demo</PillLink>
          </div>
        </div>
      </Container>
    </header>
  );
}

function Chip({ children, tone }: { children: React.ReactNode; tone: "light" | "white" | "dark" }) {
  const bg = tone === "dark" ? "bg-ink" : tone === "light" ? "bg-pill" : "bg-background ring-1 ring-hairline";
  return <span className={`mx-1 inline-flex size-[44px] translate-y-[-0.06em] items-center justify-center rounded-[12px] align-middle md:size-[68px] md:rounded-[16px] ${bg}`}>{children}</span>;
}

export function Hero() {
  return (
    <section id="top" className="pt-28 md:pt-[200px]">
      <Container className="text-center">
        <Reveal immediate>
          <h1 className="font-display text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] text-ink sm:text-[60px] md:text-[84px] md:leading-[80px]">
            Where notebooks <Chip tone="light"><PythonMark className="size-7 md:size-11" /></Chip> run<br />
            in your browser <Chip tone="white"><JupyterMark className="size-7 md:size-11" /></Chip> with<br />
            zero servers <Chip tone="dark"><WasmMark className="size-7 md:size-11" /></Chip> at all.
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-[18px] leading-[26px] text-subtle md:text-[20px]">
            The in-browser Jupyter template for apps and docs.<br className="hidden sm:block" /> Python runs client-side with Pyodide. Static files only.
          </p>
          <div className="mt-12 flex justify-center gap-2">
            <PillLink href={DEMO}>Open live demo</PillLink>
            <PillLink href={REPO} variant="secondary" arrow>See the code</PillLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

const NOTEBOOKS = [
  { id: "welcome", label: "welcome.ipynb", path: "welcome.ipynb", desc: "Environment check and basic plotting" },
  { id: "ds", label: "data_science_demo.ipynb", path: "data_science_demo.ipynb", desc: "Pandas data aggregation" },
];

export function ProductFrame() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<string>("welcome");
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [inView, setInView] = useState(false);
  const [activated, setActivated] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const tabs = [
    ...NOTEBOOKS.filter((n) => n.label.toLowerCase().includes(q.toLowerCase()) || n.desc.toLowerCase().includes(q.toLowerCase())),
    { id: "standalone", label: "Standalone", path: "welcome.ipynb", desc: "" }
  ];
  const current = tabs.find((t) => t.id === tab) ?? tabs[0]!;
  const src = `${DEMO}/notebooks/?path=${current.path}`;

  // Smart lazy-loading: Only mount iframe when user has scrolled down to the notebook section or actively clicked to load
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        // Only auto-mount if user has scrolled down past the hero or element is substantially visible
        if (entry?.isIntersecting && (window.scrollY > 200 || entry.intersectionRatio >= 0.35)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: [0.05, 0.35] }
    );
    io.observe(el);

    const onScroll = () => {
      if (window.scrollY > 200) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setInView(true);
          window.removeEventListener("scroll", onScroll);
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const shouldMount = inView || activated;

  useEffect(() => {
    if (shouldMount) {
      setLoaded(false);
      setFailed(false);
    }
  }, [src, shouldMount]);

  useEffect(() => {
    if (!shouldMount || loaded) return;
    const t = setTimeout(() => setFailed(true), 25000);
    return () => clearTimeout(t);
  }, [loaded, src, shouldMount]);

  const handleActivate = () => {
    setActivated(true);
  };

  return (
    <section ref={sectionRef} id="demo-frame" className="mt-24 md:mt-[170px]">
      <Container>
        <Reveal>
          <div className="rounded-[28px] bg-surface p-3 md:rounded-[40px] md:p-10">
            <div className="overflow-hidden rounded-[20px] bg-background md:rounded-[24px]">
              <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 md:px-7">
                <div className="flex items-center gap-6">
                  <Logo className="h-4 w-8 text-ink" />
                  <span className="hidden text-[14px] font-medium text-ink sm:inline">Notebooks</span>
                  <a href="#embed" className="hidden text-[14px] text-subtle hover:text-ink sm:inline">Embed</a>
                </div>
                <label className="mx-auto flex h-10 w-full max-w-[385px] items-center gap-2 rounded-full bg-field px-4">
                  <SearchIcon className="size-4 shrink-0 text-ink" />
                  <span className="sr-only">Search notebooks</span>
                  <input
                    value={q}
                    onChange={(e) => {
                      setQ(e.target.value);
                      handleActivate();
                    }}
                    placeholder="Search notebooks..."
                    className="min-w-0 flex-1 bg-transparent text-[14px] text-ink outline-hidden placeholder:text-subtle"
                  />
                </label>
                <div className="flex items-center gap-4 text-ink">
                  <BookmarkIcon className="hidden size-[18px] md:block" /><GlobeIcon className="hidden size-[18px] md:block" /><BellIcon className="hidden size-[18px] md:block" />
                  <span className="flex size-8 items-center justify-center rounded-full bg-pill"><PythonMark className="size-5" /></span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-hairline px-4 pt-4 md:px-7">
                <div className="mb-3 flex rounded-full bg-pill p-1 text-[13px] font-medium">
                  <span className="rounded-full bg-background px-3 py-1 text-ink shadow-xs">Pyodide</span>
                  <span className="px-3 py-1 text-subtle">Static</span>
                </div>
                <div role="tablist" className="flex min-w-0 gap-5 overflow-x-auto">
                  {tabs.map((t) => (
                    <button
                      key={t.id}
                      role="tab"
                      aria-selected={current.id === t.id}
                      onClick={() => {
                        setTab(t.id);
                        handleActivate();
                      }}
                      className={`whitespace-nowrap border-b-2 pb-3 text-[14px] font-medium transition-colors ${current.id === t.id ? "border-ink text-ink" : "border-transparent text-subtle hover:text-ink"}`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                <a href={`${DEMO}/notebooks/?path=${current.path}`} target="_blank" rel="noreferrer" className="mb-3 ml-auto inline-flex items-center gap-2 rounded-full border border-hairline px-3 py-1.5 text-[13px] font-medium text-ink hover:bg-surface">
                  <ExpandIcon className="size-4" /> Open full screen
                </a>
              </div>
              <div className="relative h-[520px] md:h-[720px]">
                {!shouldMount ? (
                  <div className="absolute inset-0 flex flex-col justify-between bg-surface/30 p-6 md:p-10">
                    <div className="space-y-4 font-mono text-[13px]">
                      <div className="flex items-center gap-2 text-subtle">
                        <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span>Pyodide WebAssembly Kernel (Ready on-demand)</span>
                      </div>
                      <div className="rounded-xl border border-hairline bg-background p-4 shadow-2xs">
                        <span className="text-subtle">[1]: </span>
                        <span className="font-semibold text-ink">import</span> numpy <span className="font-semibold text-ink">as</span> np<br />
                        <span className="ml-7 text-ink">x = np.linspace(0, 10, 100)</span>
                      </div>
                      <div className="rounded-xl border border-hairline bg-background p-4 shadow-2xs">
                        <span className="text-subtle">[2]: </span>
                        <span className="font-semibold text-ink">print</span>(f<span className="text-emerald-600">&quot;Running Python client-side in WebAssembly&quot;</span>)
                      </div>
                    </div>
                    <div className="mx-auto flex w-full max-w-md flex-col items-center justify-center rounded-2xl border border-hairline bg-background/95 p-6 text-center shadow-xs backdrop-blur-xs">
                      <div className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-surface">
                        <PythonMark className="size-7" />
                      </div>
                      <p className="font-display text-[18px] font-semibold text-ink">Interactive In-Browser Session</p>
                      <p className="mt-1 text-[13px] text-subtle">Runs 100% in your browser using Pyodide WebAssembly. Zero server latency.</p>
                      <button
                        type="button"
                        onClick={handleActivate}
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-background transition-transform hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <PlayIcon className="size-4" /> Load interactive notebook
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {!loaded && !failed && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/95 backdrop-blur-xs z-10">
                        <div className="shimmer absolute inset-0" aria-hidden />
                        <div className="relative z-20 flex flex-col items-center gap-3 text-center">
                          <span className="flex size-12 items-center justify-center rounded-2xl bg-surface shadow-xs">
                            <PythonMark className="size-7 animate-pulse" />
                          </span>
                          <p className="text-[15px] font-medium text-ink">Starting in-browser Pyodide notebook...</p>
                          <p className="text-[13px] text-subtle">Compiling WebAssembly modules client-side</p>
                        </div>
                      </div>
                    )}
                    {failed ? (
                      <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                        <p className="text-subtle">The notebook couldn&apos;t load here.</p>
                        <PillLink href={DEMO}>Open live demo</PillLink>
                      </div>
                    ) : (
                      <iframe
                        key={src}
                        title={`Live notebook: ${current.label}`}
                        src={src}
                        loading="lazy"
                        allow="cross-origin-isolated; fullscreen"
                        onLoad={() => setLoaded(true)}
                        onError={() => setFailed(true)}
                        className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
                      />
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

const INDEX: [string, string[]][] = [
  ["Libraries", ["NumPy", "Pandas", "Matplotlib", "SymPy", "Pyodide"]],
  ["Notebooks", ["welcome.ipynb", "data_science_demo.ipynb", "Your own .ipynb", "Standalone view", "Full screen"]],
  ["Hosts", ["Cloudflare Pages", "Netlify", "GitHub Pages", "Any static server", "Local dev"]],
  ["Embed", ["iframe", "?path= parameter", "cross-origin-isolated", "Responsive sizing", "Docs and dashboards"]],
];
const TARGET: Record<string, string> = { Libraries: "#features", Notebooks: "#top", Hosts: "#deploy", Embed: "#embed" };

export function MegaIndex() {
  return (
    <section id="features" className="mt-6 scroll-mt-24">
      <Container>
        <Reveal>
          <div className="rounded-[28px] bg-surface p-3 md:rounded-[40px] md:p-10">
            <div className="grid grid-cols-2 gap-8 rounded-[24px] bg-background p-7 md:grid-cols-4 md:p-10">
              {INDEX.map(([label, items]) => (
                <div key={label}>
                  <p className="mb-3 text-[12px] text-subtle">{label}</p>
                  <ul className="space-y-0.5">
                    {items.map((i) => <li key={i}><a href={TARGET[label]} className="text-[17px] leading-[28px] text-ink hover:underline md:text-[20px]">{i}</a></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function BuiltOnRow() {
  const marks = ["Pyodide", "JupyterLite", "NumPy", "pandas", "Matplotlib", "Cloudflare"];
  return (
    <section className="mt-24">
      <Container>
        <Reveal>
          <p className="text-center text-[13px] text-subtle">Built on open source</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-14 gap-y-6">
            {marks.map((m, i) => <span key={m} className={`font-display text-[26px] tracking-[-0.03em] text-logo md:text-[32px] ${i % 2 ? "font-semibold" : "font-bold italic"}`}>{m}</span>)}
          </div>
          <div className="mt-20 h-px bg-hairline" />
        </Reveal>
      </Container>
    </section>
  );
}
