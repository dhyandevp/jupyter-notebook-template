import { useCallback, useEffect, useRef, useState } from "react";
import {
  CheckIcon,
  ChevronLeft,
  ChevronRight,
  CloudIcon,
  CopyIcon,
  ExternalLinkIcon,
  GitHubIcon,
  NetlifyIcon,
  PauseIcon,
  PlayIcon,
  PythonMark,
  SparkSearch,
  WasmMark,
} from "./icons";
import { CodeBlock, Container, DEMO, PillLink, Reveal, useCopy } from "./ui";

export function Statement() {
  return (
    <section className="mt-32 md:mt-[180px]">
      <Container>
        <Reveal className="font-display text-[30px] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[44px] md:leading-[48px]">
          <p className="text-ink">Running Python used to need a server.<br />Now, it's one iframe.</p>
          <p className="mt-10 text-subtle md:mt-14">Every notebook platform has that backend.<br />Kernels, containers, queues and monthly bills,<br />yet somehow never needed for a demo.</p>
        </Reveal>
      </Container>
    </section>
  );
}

function Cell({ n, code, children }: { n: number; code: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-background p-4 text-[13px] shadow-xs">
      <div className="flex gap-3 font-mono"><span className="text-subtle">[{n}]:</span><pre className="whitespace-pre-wrap text-ink">{code}</pre></div>
      {children && <div className="mt-3 border-t border-hairline pt-3">{children}</div>}
    </div>
  );
}

const CARDS = [
  { w: "w-[300px] md:w-[420px]", chip: "dark", glyph: "np", title: "NumPy", body: <Cell n={1} code={"import numpy as np\nx = np.linspace(0, 1, 5)\nx"}><pre className="font-mono text-ink">array([0.  , 0.25, 0.5 , 0.75, 1.  ])</pre></Cell> },
  { w: "w-[320px] md:w-[570px]", chip: "white", glyph: "pd", title: "Pandas", body: (
    <Cell n={2} code={'df.groupby("Category")["Requests"].sum()'}>
      <table className="w-full text-left font-mono text-[12px]"><thead className="text-subtle"><tr><th className="py-1">Category</th><th>Requests</th></tr></thead>
        <tbody className="text-ink">{[["DevOps", "3,021"], ["Backend", "1,728"], ["Frontend", "230"]].map(([a, b]) => <tr key={a} className="border-t border-hairline"><td className="py-1.5">{a}</td><td>{b}</td></tr>)}</tbody></table>
    </Cell>) },
  { w: "w-[300px] md:w-[460px]", chip: "dark", glyph: "plt", title: "Matplotlib", body: (
    <Cell n={3} code={"plt.plot(x, np.sin(x))"}>
      <svg viewBox="0 0 300 140" className="w-full"><path d="M10 130H295M10 130V5" stroke="currentColor" className="text-hairline" strokeWidth="1.5" /><path d="M10 70C45 10 80 10 110 70S180 130 215 70 270 15 295 40" fill="none" stroke="#1f77b4" strokeWidth="2.5" /></svg>
    </Cell>) },
  { w: "w-[260px] md:w-[300px]", chip: "white", glyph: "∫", title: "SymPy", body: (
    <Cell n={4} code={"integrate(x**2, x)"}><p className="font-serif text-[28px] italic text-ink">x³ ⁄ 3</p></Cell>) },
  { w: "w-[300px] md:w-[420px]", chip: "dark", glyph: "py", title: "Pyodide", body: (
    <div className="space-y-3 rounded-2xl bg-background p-5 shadow-xs">
      <span className="inline-flex items-center gap-2 rounded-full bg-pill px-3 py-1 text-[13px] font-medium text-ink"><PythonMark className="size-4" />Python 3 (Pyodide)</span>
      <p className="flex items-center gap-2 text-[14px] text-ink"><span className="size-2 rounded-full bg-ink" />Running in your browser</p>
      <p className="text-[13px] text-subtle">WebAssembly · no kernel server</p>
    </div>) },
] as const;

export function FeatureCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const set0Ref = useRef<HTMLDivElement>(null);
  const set1Ref = useRef<HTMLDivElement>(null);

  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const periodRef = useRef(0);
  const posRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const isCoastingRef = useRef(false);
  const userInteractingRef = useRef(false);
  const velocityRef = useRef(0);
  const lastPointerX = useRef(0);
  const lastPointerTime = useRef(0);
  const resumeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Only animate when carousel is visible in viewport to prevent initial load CPU lag
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry?.isIntersecting ?? false);
      },
      { rootMargin: "150px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const measurePeriod = useCallback(() => {
    if (set0Ref.current && set1Ref.current) {
      const p = set1Ref.current.offsetLeft - set0Ref.current.offsetLeft;
      if (p > 0) {
        periodRef.current = p;
        return p;
      }
    }
    return 0;
  }, []);

  // Measure initial size and keep period updated on resize
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const setup = () => {
      const p = measurePeriod();
      if (p > 0 && posRef.current === 0) {
        posRef.current = 2 * p;
        container.scrollLeft = 2 * p;
      }
    };

    setup();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => setup()) : null;
    if (ro && set0Ref.current) ro.observe(set0Ref.current);
    if (ro) ro.observe(container);
    window.addEventListener("resize", setup);

    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", setup);
    };
  }, [measurePeriod]);

  // Respect user motion preferences
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery?.matches) {
      setIsPaused(true);
    }
    const handler = (e: MediaQueryListEvent) => {
      if (e.matches) setIsPaused(true);
    };
    mediaQuery?.addEventListener?.("change", handler);
    return () => mediaQuery?.removeEventListener?.("change", handler);
  }, []);

  // Continuous high-precision rAF smooth auto-scroller with momentum coasting
  useEffect(() => {
    if (!isVisible) return; // Completely pauses rAF when offscreen!

    let lastTime: number | null = null;
    let rafId: number;

    const loop = (now: number) => {
      if (lastTime === null) lastTime = now;
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;

      const container = containerRef.current;
      const period = periodRef.current;

      if (container && period > 0) {
        if (isDraggingRef.current) {
          // Manual pointer move is driving position
        } else if (isCoastingRef.current) {
          posRef.current -= velocityRef.current;
          velocityRef.current *= 0.94; // friction deceleration

          while (posRef.current >= 3 * period) posRef.current -= period;
          while (posRef.current < 2 * period) posRef.current += period;

          container.scrollLeft = posRef.current;

          if (Math.abs(velocityRef.current) < 0.2) {
            isCoastingRef.current = false;
            velocityRef.current = 0;
          }
        } else if (!isPaused && !isHoveredRef.current && !userInteractingRef.current) {
          // Smooth continuous auto-scroll speed (36px/sec)
          const speed = 36;
          posRef.current += (speed * dt) / 1000;

          while (posRef.current >= 3 * period) posRef.current -= period;
          while (posRef.current < 2 * period) posRef.current += period;

          container.scrollLeft = posRef.current;
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [isVisible, isPaused]);

  // Handle manual scroll (trackpad, mouse wheel, native touch)
  const handleScroll = () => {
    const container = containerRef.current;
    const period = periodRef.current;
    if (!container || period <= 0) return;

    const current = container.scrollLeft;
    if (Math.abs(current - posRef.current) > 1.5 && !isDraggingRef.current) {
      posRef.current = current;
      userInteractingRef.current = true;

      if (posRef.current >= 3 * period) {
        posRef.current -= period;
        container.scrollLeft = posRef.current;
      } else if (posRef.current < 2 * period) {
        posRef.current += period;
        container.scrollLeft = posRef.current;
      }

      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = setTimeout(() => {
        userInteractingRef.current = false;
      }, 1500);
    }
  };

  // Button navigation (smooth scroll by card size)
  const scrollByAmount = (amount: number) => {
    const container = containerRef.current;
    if (!container) return;

    userInteractingRef.current = true;
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = setTimeout(() => {
      userInteractingRef.current = false;
    }, 2200);

    container.scrollBy({ left: amount, behavior: "smooth" });
  };

  // Mouse pointer dragging with capture and momentum
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const container = containerRef.current;
    if (!container) return;

    isDraggingRef.current = true;
    isCoastingRef.current = false;
    userInteractingRef.current = true;
    lastPointerX.current = e.clientX;
    lastPointerTime.current = performance.now();
    velocityRef.current = 0;

    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const container = containerRef.current;
    const period = periodRef.current;
    if (!container || period <= 0) return;

    const now = performance.now();
    const dt = now - lastPointerTime.current;
    const dx = e.clientX - lastPointerX.current;

    if (dt > 0) {
      const instantVelocity = (dx / dt) * 16;
      velocityRef.current = velocityRef.current * 0.4 + instantVelocity * 0.6;
    }

    lastPointerX.current = e.clientX;
    lastPointerTime.current = now;

    posRef.current -= dx;
    while (posRef.current >= 3 * period) posRef.current -= period;
    while (posRef.current < 2 * period) posRef.current += period;

    container.scrollLeft = posRef.current;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;

    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture was already released or not supported
    }

    if (Math.abs(velocityRef.current) > 0.6) {
      isCoastingRef.current = true;
    }

    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = setTimeout(() => {
      userInteractingRef.current = false;
    }, 1800);
  };

  return (
    <section className="mt-32 md:mt-[180px]">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Reveal className="flex items-center gap-3">
            <SparkSearch className="size-9 text-ink" />
            <h2 className="font-display text-[28px] font-semibold tracking-[-0.035em] text-ink md:text-[40px]">
              Runs entirely in the tab
            </h2>
          </Reveal>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-pill px-3.5 text-[13px] font-medium text-ink transition-colors hover:bg-pill-hover focus-visible:outline-2 focus-visible:outline-ink active:scale-95"
              aria-label={isPaused ? "Resume auto-scroll" : "Pause auto-scroll"}
            >
              {isPaused ? <PlayIcon className="size-3.5" /> : <PauseIcon className="size-3.5" />}
              <span>{isPaused ? "Play" : "Pause"}</span>
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(-420)}
              aria-label="Previous card"
              className="inline-flex size-9 items-center justify-center rounded-full bg-pill text-ink transition-colors hover:bg-pill-hover focus-visible:outline-2 focus-visible:outline-ink active:scale-95"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(420)}
              aria-label="Next card"
              className="inline-flex size-9 items-center justify-center rounded-full bg-pill text-ink transition-colors hover:bg-pill-hover focus-visible:outline-2 focus-visible:outline-ink active:scale-95"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </Container>
      <Reveal>
        <div className="relative mt-10">
          {/* Subtle gradient fades on edges for smooth appearance */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-background to-transparent md:w-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background to-transparent md:w-20" />

          <div
            ref={containerRef}
            tabIndex={0}
            aria-label="Library feature cards"
            onScroll={handleScroll}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerEnter={() => {
              isHoveredRef.current = true;
            }}
            onPointerLeave={() => {
              isHoveredRef.current = false;
            }}
            onFocus={() => {
              isHoveredRef.current = true;
            }}
            onBlur={() => {
              isHoveredRef.current = false;
            }}
            className="no-scrollbar flex cursor-grab select-none gap-5 overflow-x-auto px-5 pb-2 focus-visible:outline-2 focus-visible:outline-ink active:cursor-grabbing lg:px-[max(1.25rem,calc((100vw-1262px)/2-120px))]"
          >
            {[0, 1, 2, 3, 4].map((setIdx) => (
              <div
                key={setIdx}
                ref={setIdx === 0 ? set0Ref : setIdx === 1 ? set1Ref : undefined}
                className="flex shrink-0 items-center gap-5"
                aria-hidden={setIdx !== 2}
              >
                {CARDS.map((c) => (
                  <article
                    key={`${setIdx}-${c.title}`}
                    className={`card-lift relative h-[384px] shrink-0 overflow-hidden rounded-[32px] bg-surface ${c.w}`}
                  >
                    <span
                      className={`absolute left-5 top-5 flex size-16 items-center justify-center rounded-[16px] font-display text-[20px] font-bold ${
                        c.chip === "dark" ? "bg-ink text-background" : "bg-background text-ink"
                      }`}
                    >
                      {c.glyph}
                    </span>
                    <p className="absolute right-6 top-8 text-[14px] font-medium text-subtle">{c.title}</p>
                    <div className="absolute inset-x-6 top-28 select-none">{c.body}</div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

type EmbedFormat = "html" | "react" | "markdown" | "url";

export function EmbedSplit() {
  const [format, setFormat] = useState<EmbedFormat>("html");
  const [notebook, setNotebook] = useState("welcome.ipynb");
  const [height, setHeight] = useState("700px");
  const [isolation, setIsolation] = useState(true);
  const [copied, setCopied] = useState(false);
  const copy = useCopy();

  const embedUrl = `${DEMO}/notebooks/index.html?path=${notebook}`;

  const snippet = (() => {
    if (format === "url") {
      return embedUrl;
    }
    if (format === "react") {
      return `// React / Next.js Component
export function PythonNotebook() {
  return (
    <iframe
      src="${embedUrl}"
      width="100%"
      height="${height}"
      className="w-full rounded-2xl border-0 shadow-sm"
      ${isolation ? 'allow="cross-origin-isolated"' : ""}
      title="Jupyter in Browser"
    />
  );
}`;
    }
    if (format === "markdown") {
      return `<!-- Markdown / MDX (Docusaurus, VitePress, Mintlify) -->
<iframe
  src="${embedUrl}"
  width="100%"
  height="${height}"
  style={{ border: 0, borderRadius: "16px" }}
  ${isolation ? 'allow="cross-origin-isolated"' : ""}
/>`;
    }
    // HTML
    return `<iframe
  src="${embedUrl}"
  width="100%"
  height="${height}"
  frameborder="0"
  ${isolation ? 'allow="cross-origin-isolated"' : ""}
  title="Jupyter Notebook"
></iframe>`;
  })();

  const handleCopy = () => {
    copy(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="embed" className="mt-32 scroll-mt-24 md:mt-[180px]">
      <Container className="grid items-center gap-12 md:grid-cols-[2fr_3fr]">
        <Reveal>
          <h2 className="font-display text-[32px] font-semibold tracking-[-0.035em] text-ink md:text-[40px]">
            Drop it into any app.
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-subtle md:text-[18px]">
            Embed interactive Jupyter notebooks into your documentation, blog posts, courseware, or web apps with a single line of code. No server setup or API keys needed.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <PillLink variant="secondary" onClick={handleCopy}>
              {copied ? "Copied to clipboard!" : "Copy embed code"}
            </PillLink>
            <span className="text-[13px] text-subtle">Free · MIT licensed</span>
          </div>
          <div className="mt-12 flex gap-5 text-ink md:mt-16">
            <GitHubIcon className="size-10" aria-label="GitHub" />
            <CloudIcon className="size-10" />
            <NetlifyIcon className="size-10" />
            <span className="grayscale">
              <PythonMark className="size-10" />
            </span>
            <span className="grayscale">
              <WasmMark className="size-10" />
            </span>
          </div>
        </Reveal>

        <Reveal>
          <div className="rounded-[36px] bg-surface p-5 shadow-xs md:p-8">
            {/* Header with Framework Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
              <div className="flex flex-wrap items-center gap-1.5 rounded-full bg-field p-1">
                {(
                  [
                    { id: "html", label: "HTML iframe" },
                    { id: "react", label: "React / Next.js" },
                    { id: "markdown", label: "Markdown" },
                    { id: "url", label: "Direct URL" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFormat(tab.id)}
                    className={`rounded-full px-3 py-1.5 text-[12px] font-medium transition-all sm:text-[13px] ${
                      format === tab.id
                        ? "bg-background text-ink shadow-xs"
                        : "text-subtle hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <a
                href={embedUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-subtle transition-colors hover:text-ink"
              >
                <span>Live preview</span>
                <ExternalLinkIcon className="size-3.5" />
              </a>
            </div>

            {/* Interactive Customizer Controls */}
            <div className="my-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wider text-subtle">
                  Notebook
                </label>
                <select
                  value={notebook}
                  onChange={(e) => setNotebook(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-hairline bg-background px-3 py-2 text-[13px] font-medium text-ink outline-hidden transition-colors focus:border-ink"
                >
                  <option value="welcome.ipynb">welcome.ipynb</option>
                  <option value="data_science_demo.ipynb">data_science_demo.ipynb</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wider text-subtle">
                  Height
                </label>
                <select
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-hairline bg-background px-3 py-2 text-[13px] font-medium text-ink outline-hidden transition-colors focus:border-ink"
                >
                  <option value="600px">600px</option>
                  <option value="700px">700px (Default)</option>
                  <option value="800px">800px</option>
                  <option value="100%">100% (Responsive)</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-semibold uppercase tracking-wider text-subtle">
                  WASM Isolation
                </label>
                <button
                  type="button"
                  onClick={() => setIsolation((prev) => !prev)}
                  className={`mt-1.5 flex w-full items-center justify-between rounded-xl border px-3 py-2 text-[13px] font-medium transition-colors ${
                    isolation
                      ? "border-hairline bg-background text-ink"
                      : "border-hairline bg-field text-subtle"
                  }`}
                >
                  <span className="truncate">cross-origin</span>
                  <span
                    className={`size-2 shrink-0 rounded-full ${
                      isolation ? "bg-emerald-500" : "bg-neutral-300"
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Live Code Preview Window */}
            <div className="relative overflow-hidden rounded-2xl bg-footer font-mono text-[13px] text-background/90 shadow-inner">
              <div className="flex items-center justify-between border-b border-background/10 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-red-500/80" />
                  <span className="size-2.5 rounded-full bg-yellow-500/80" />
                  <span className="size-2.5 rounded-full bg-green-500/80" />
                  <span className="ml-2 font-sans text-[11px] text-background/50">
                    {format === "react"
                      ? "Notebook.tsx"
                      : format === "markdown"
                        ? "docs.mdx"
                        : format === "url"
                          ? "direct-link.txt"
                          : "embed.html"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-background/10 px-3 py-1 text-[12px] font-medium text-background transition-colors hover:bg-background/20"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="size-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="size-3.5" />
                      <span>Copy snippet</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="no-scrollbar max-h-[220px] overflow-auto p-4 leading-relaxed whitespace-pre-wrap break-all">
                {snippet}
              </pre>
            </div>

            {/* Clean 2-column parameter guide cards */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-background p-4 text-[13px] shadow-xs">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-ink">Notebook Routing</p>
                  <code className="rounded bg-field px-1.5 py-0.5 font-mono text-[11px] text-ink">
                    ?path=
                  </code>
                </div>
                <p className="mt-2 text-subtle">
                  Load any notebook from your <code className="font-mono text-ink">files/</code> directory. Custom notebooks load without any build step.
                </p>
              </div>

              <div className="rounded-2xl bg-background p-4 text-[13px] shadow-xs">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-ink">Security & Isolation</p>
                  <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 font-sans text-[11px] font-medium text-emerald-600">
                    WASM Multi-core
                  </span>
                </div>
                <p className="mt-2 text-subtle">
                  <code className="font-mono text-ink">cross-origin-isolated</code> enables SharedArrayBuffer for parallel compute in Pyodide.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
