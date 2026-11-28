import { CloudIcon, GitHubIcon, JupyterMark, Logo, NetlifyIcon, PythonMark, WasmMark } from "./icons";
import { CodeBlock, Container, DEMO, PillLink, REPO, Reveal } from "./ui";

const STEPS = [
  { t: "Run it locally", d: "Serve the folder, then open http://localhost:8080", code: "npx serve .\n# or\npython3 -m http.server 8080" },
  { t: "Add a notebook", d: "Drop the .ipynb in files/ and register it in api/contents/all.json. Optionally add an <option> to <select id=\"notebookSelector\"> in index.html.", code: '{"name": "example.ipynb","path": "example.ipynb","type": "notebook","writable": true}' },
  { t: "Deploy", d: "Or connect the repo to Cloudflare Pages (build command: none, output directory: /).", code: "npx wrangler pages deploy . --project-name=jupyterexam --branch=main" },
];

export function QuickStart() {
  return (
    <section id="quick-start" className="mt-32 scroll-mt-24 md:mt-[180px]">
      <Container>
        <Reveal className="font-display text-[30px] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[44px]">
          <p className="text-ink">Three steps.</p><p className="text-subtle">No build step. No backend.</p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.t}>
              <div className="card-lift flex h-full flex-col rounded-[32px] bg-surface p-7">
                <span className="w-fit rounded-full bg-background px-3 py-1 text-[13px] font-semibold text-ink">0{i + 1}</span>
                <h3 className="mt-5 font-display text-[28px] font-semibold tracking-[-0.03em] text-ink">{s.t}</h3>
                <p className="mt-2 flex-1 text-[15px] text-subtle">{s.d}</p>
                <CodeBlock code={s.code} className="mt-6" />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

const TREE = `.
├── index.html
├── _headers
├── jupyter-lite.json
├── files/
│   ├── welcome.ipynb
│   └── data_science_demo.ipynb
├── api/
│   └── contents/
│       └── all.json
└── static/`;
const NOTES = [["index.html", "Host page with the notebook iframe"], ["_headers", "Caching rules for WASM assets"], ["jupyter-lite.json", "Runtime config"], ["files/", "Pre-loaded notebooks"], ["api/contents/all.json", "Virtual filesystem listing"], ["static/", "Pyodide WASM binaries"]];

export function FileTree() {
  return (
    <section className="mt-32 md:mt-[180px]">
      <Container>
        <Reveal>
          <div className="grid gap-8 rounded-[40px] bg-surface p-6 md:grid-cols-2 md:p-10">
            <pre className="overflow-x-auto rounded-[24px] bg-footer p-7 font-mono text-[14px] leading-7 text-background/85">{TREE}</pre>
            <div className="flex flex-col justify-center">
              <h2 className="mb-6 font-display text-[28px] font-semibold tracking-[-0.035em] text-ink md:text-[40px]">What's inside</h2>
              <dl className="space-y-3">
                {NOTES.map(([k, v]) => <div key={k} className="grid grid-cols-[minmax(0,180px)_1fr] gap-4 border-t border-hairline pt-3 text-[14px]"><dt className="font-mono text-ink">{k}</dt><dd className="text-subtle">{v}</dd></div>)}
              </dl>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

const Tile = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`float flex size-20 items-center justify-center rounded-[20px] bg-background shadow-sm md:size-24 ${className}`}>{children}</div>
);

export function QuoteAndCrossSell() {
  return (
    <section id="deploy" className="mt-32 scroll-mt-24 bg-surface pb-24 pt-20 md:mt-[180px]">
      <Container>
        <Reveal>
          <span className="block font-display text-[56px] font-bold leading-none text-ink">“</span>
          <div className="mt-4 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <blockquote className="max-w-[780px] font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.035em] text-ink md:text-[44px] md:leading-[48px]">
              Python executes entirely client-side inside the browser. No remote kernel servers, containers, or backend infrastructure are required.
            </blockquote>
            <div className="flex items-center gap-3">
              <span className="relative flex size-12 items-center justify-center rounded-full bg-background"><Logo className="h-3.5 w-7 text-ink" /><span className="absolute -bottom-0.5 -right-0.5 size-4 rounded-full border-2 border-surface bg-ink" /></span>
              <div><p className="text-[15px] font-semibold text-ink">Project README</p><p className="text-[14px] text-subtle">JupyterLite Web Integration</p></div>
            </div>
          </div>
        </Reveal>
        <Reveal className="relative mt-32 flex min-h-[300px] items-center justify-center">
          <div className="pointer-events-none absolute left-0 top-1/2 hidden -translate-y-1/2 flex-col md:flex lg:left-10">
            <Tile className="blur-[1px]"><CloudIcon className="size-10 text-ink" /></Tile>
            <Tile className="-mt-4 ml-14 [animation-delay:.6s]"><NetlifyIcon className="size-10 text-ink" /></Tile>
            <Tile className="-mt-4 blur-[1px] [animation-delay:1.2s]"><GitHubIcon className="size-10 text-ink" /></Tile>
          </div>
          <div className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 flex-col items-end md:flex lg:right-10">
            <Tile className="blur-[1px] [animation-delay:.3s]"><PythonMark className="size-10" /></Tile>
            <Tile className="-mt-4 mr-14 [animation-delay:.9s]"><WasmMark className="size-10" /></Tile>
            <Tile className="-mt-4 blur-[1px] [animation-delay:1.5s]"><JupyterMark className="size-10" /></Tile>
          </div>
          <div className="max-w-md text-center">
            <p className="font-display text-[28px] font-bold tracking-[-0.035em] text-subtle md:text-[36px]">Hosting somewhere else?</p>
            <p className="font-display text-[28px] font-bold leading-tight tracking-[-0.035em] text-ink md:text-[36px]">It's just static files.</p>
            <p className="mt-4 text-[15px] text-subtle">Deploy to Cloudflare Pages, Netlify, GitHub Pages or any static host. No server config beyond the included _headers file.</p>
            <div className="mt-6"><PillLink href="#quick-start" variant="secondary">See deploy steps</PillLink></div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function ClosingAndFooter() {
  return (
    <footer className="bg-footer">
      <div className="rounded-b-[40px] bg-background py-32 md:py-44">
        <Container className="text-center">
          <Reveal>
            <h2 className="font-display text-[40px] font-bold leading-[1] tracking-[-0.04em] text-ink md:text-[56px]">Ship notebooks,<br />not servers.</h2>
            <p className="mx-auto mt-6 max-w-lg text-[16px] text-subtle">JupyterLite Web Integration is open source and MIT licensed.<br className="hidden sm:block" /> It's still just static files at heart, now with Python in the browser.</p>
            <div className="mt-10 flex justify-center gap-2">
              <PillLink href={DEMO}>Open live demo</PillLink>
              <PillLink href={REPO} variant="secondary" arrow>Star on GitHub</PillLink>
            </div>
          </Reveal>
        </Container>
      </div>
      <div className="relative h-[260px] overflow-hidden md:h-[420px]">
        <Container className="relative z-10 flex flex-wrap items-start justify-between gap-6 pt-12">
          <nav className="flex flex-wrap gap-6 text-[14px] font-medium text-background">
            <a href={DEMO} target="_blank" rel="noreferrer" className="hover:opacity-70">Live demo</a>
            <a href={REPO} target="_blank" rel="noreferrer" className="hover:opacity-70">GitHub</a>
            <a href="#embed" className="hover:opacity-70">Embed</a>
            <a href="#quick-start" className="hover:opacity-70">Quick start</a>
          </nav>
          <p className="text-[13px] text-background/55">Template code: MIT. JupyterLite &amp; Pyodide: Modified BSD.</p>
        </Container>
        <p aria-hidden className="absolute -bottom-[0.38em] left-[-0.04em] whitespace-nowrap font-display text-[140px] font-bold leading-none tracking-[-0.06em] text-wordmark md:text-[300px] xl:text-[420px]">JupyterLite</p>
      </div>
    </footer>
  );
}
