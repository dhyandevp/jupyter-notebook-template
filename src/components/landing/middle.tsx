import { useRef } from "react";
import { CloudIcon, GitHubIcon, NetlifyIcon, PythonMark, SparkSearch, WasmMark } from "./icons";
import { CodeBlock, Container, PillLink, Reveal, useCopy } from "./ui";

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
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; s: number } | null>(null);
  return (
    <section className="mt-32 md:mt-[180px]">
      <Container>
        <Reveal className="flex items-center gap-3">
          <SparkSearch className="size-9 text-ink" />
          <h2 className="font-display text-[28px] font-semibold tracking-[-0.035em] text-ink md:text-[40px]">Runs entirely in the tab</h2>
        </Reveal>
      </Container>
      <Reveal>
        <div ref={ref} tabIndex={0} aria-label="Library feature cards" className="no-scrollbar mt-10 flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 focus-visible:outline-2 focus-visible:outline-ink active:cursor-grabbing lg:px-[max(1.25rem,calc((100vw-1262px)/2-120px))]"
          onPointerDown={(e) => { if (e.pointerType === "mouse" && ref.current) drag.current = { x: e.clientX, s: ref.current.scrollLeft }; }}
          onPointerMove={(e) => { if (drag.current && ref.current) ref.current.scrollLeft = drag.current.s - (e.clientX - drag.current.x); }}
          onPointerUp={() => (drag.current = null)} onPointerLeave={() => (drag.current = null)}>
          {CARDS.map((c) => (
            <article key={c.title} className={`card-lift relative h-[384px] shrink-0 snap-start overflow-hidden rounded-[32px] bg-surface ${c.w}`}>
              <span className={`absolute left-5 top-5 flex size-16 items-center justify-center rounded-[16px] font-display text-[20px] font-bold ${c.chip === "dark" ? "bg-ink text-background" : "bg-background text-ink"}`}>{c.glyph}</span>
              <p className="absolute right-6 top-8 text-[14px] font-medium text-subtle">{c.title}</p>
              <div className="absolute inset-x-6 top-28 select-none">{c.body}</div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

const SNIPPET = `<iframe src="https://your-domain.pages.dev/notebooks/index.html?path=welcome.ipynb" width="100%" height="700px" frameborder="0" allow="cross-origin-isolated"></iframe>`;

export function EmbedSplit() {
  const copy = useCopy();
  return (
    <section id="embed" className="mt-32 scroll-mt-24 md:mt-[180px]">
      <Container className="grid items-center gap-12 md:grid-cols-[2fr_3fr]">
        <Reveal>
          <h2 className="font-display text-[32px] font-semibold tracking-[-0.035em] text-ink md:text-[40px]">Drop it into any app.</h2>
          <div className="mt-6 flex items-center gap-3">
            <PillLink variant="secondary" onClick={() => copy(SNIPPET)}>Copy embed code</PillLink>
            <span className="text-[13px] text-subtle">Free · MIT licensed</span>
          </div>
          <div className="mt-16 flex gap-5 text-ink md:mt-20">
            <GitHubIcon className="size-10" aria-label="GitHub" /><CloudIcon className="size-10" /><NetlifyIcon className="size-10" />
            <span className="grayscale"><PythonMark className="size-10" /></span><span className="grayscale"><WasmMark className="size-10" /></span>
          </div>
        </Reveal>
        <Reveal>
          <div className="relative h-[560px] overflow-hidden rounded-[40px] bg-surface md:h-[620px]">
            <div className="ml-auto mr-8 mt-10 max-w-[340px] rounded-[20px] bg-bubble px-5 py-3 text-[15px] text-ink">Embed a Python notebook in my docs page and keep it fast</div>
            <p className="ml-8 mt-8 text-[13px] text-subtle">Found 1 snippet</p>
            <div className="absolute left-8 top-[200px] flex gap-4">
              <div className="w-[300px] shrink-0"><CodeBlock code={SNIPPET} className="h-[420px]" /></div>
              <div className="h-[420px] w-[280px] shrink-0 rounded-2xl bg-background p-5 text-[13px]">
                <p className="mb-3 font-semibold text-ink">Parameters</p>
                <div className="border-t border-hairline py-3"><code className="font-mono text-ink">path</code><p className="mt-1 text-subtle">Notebook name in files/</p></div>
                <div className="border-t border-hairline py-3"><p className="font-medium text-ink">Standalone</p><code className="mt-1 block break-all font-mono text-subtle">/notebooks/index.html?path=&lt;filename&gt;</code></div>
              </div>
              <div className="h-[420px] w-[280px] shrink-0 rounded-2xl bg-background p-5 text-[13px]">
                <p className="mb-3 font-semibold text-ink">Security & Isolation</p>
                <div className="border-t border-hairline py-3">
                  <code className="font-mono text-ink">cross-origin-isolated</code>
                  <p className="mt-1 text-subtle">Unlocks SharedArrayBuffer for multithreaded Pyodide compute.</p>
                </div>
                <div className="border-t border-hairline py-3">
                  <p className="font-medium text-ink">Client Execution</p>
                  <p className="mt-1 text-subtle">Runs 100% in WebAssembly without server costs or queue latency.</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
