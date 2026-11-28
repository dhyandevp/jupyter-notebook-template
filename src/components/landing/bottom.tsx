import { CloudIcon, GitHubIcon, JupyterMark, Logo, NetlifyIcon, PythonMark, WasmMark } from "./icons";
import { BLOG, CodeBlock, Container, DEMO, EMAIL, LINKS, PillLink, PORTFOLIO, REPO, Reveal } from "./ui";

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

const Tile = ({
  children,
  className = "",
  variant = 1,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: 1 | 2 | 3;
  delay?: number;
}) => {
  const floatClass = variant === 2 ? "float-2" : variant === 3 ? "float-3" : "float-1";
  return (
    <div
      style={delay ? { animationDelay: `${delay}s` } : undefined}
      className={`${floatClass} float-hover flex size-20 items-center justify-center rounded-[22px] border border-hairline/60 bg-background md:size-24 cursor-pointer select-none ${className}`}
    >
      {children}
    </div>
  );
};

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
              <div>
                <a href={PORTFOLIO} target="_blank" rel="noreferrer" className="text-[15px] font-semibold text-ink hover:underline">Dhyan Dev</a>
                <p className="text-[14px] text-subtle">
                  <a href={LINKS} target="_blank" rel="noreferrer" className="hover:underline">links.dhyandev.sbs</a>
                  {" · "}
                  <a href={`mailto:${EMAIL}`} className="hover:underline">{EMAIL}</a>
                </p>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal className="relative mt-32 flex min-h-[300px] items-center justify-center">
          <div className="absolute left-0 top-1/2 hidden -translate-y-1/2 flex-col md:flex lg:left-8">
            <Tile variant={1} delay={-1.8} className="opacity-90 scale-95 blur-[0.4px]">
              <CloudIcon className="size-10 text-ink" />
            </Tile>
            <Tile variant={2} delay={-4.2} className="-mt-4 ml-14 z-10 scale-105">
              <NetlifyIcon className="size-10 text-ink" />
            </Tile>
            <Tile variant={3} delay={-5.6} className="-mt-4 opacity-90 scale-95 blur-[0.4px]">
              <GitHubIcon className="size-10 text-ink" />
            </Tile>
          </div>
          <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 flex-col items-end md:flex lg:right-8">
            <Tile variant={2} delay={-2.4} className="opacity-90 scale-95 blur-[0.4px]">
              <PythonMark className="size-10" />
            </Tile>
            <Tile variant={1} delay={-4.8} className="-mt-4 mr-14 z-10 scale-105">
              <WasmMark className="size-10" />
            </Tile>
            <Tile variant={3} delay={-1.1} className="-mt-4 opacity-90 scale-95 blur-[0.4px]">
              <JupyterMark className="size-10" />
            </Tile>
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
      <div className="relative min-h-[300px] overflow-hidden pb-14 pt-12 md:min-h-[440px]">
        <Container className="relative z-10 flex flex-col items-center justify-center text-center gap-6">
          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[15px] font-medium text-background">
            <a href={DEMO} target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-70">Live demo</a>
            <a href={REPO} target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-70">GitHub</a>
            <a href={BLOG} target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-70">Blog</a>
            <a href={LINKS} target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-70">Links</a>
            <a href={PORTFOLIO} target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-70">Portfolio</a>
            <a href={`mailto:${EMAIL}`} className="transition-opacity hover:opacity-70">Contact</a>
            <a href="#embed" className="transition-opacity hover:opacity-70">Embed</a>
            <a href="#quick-start" className="transition-opacity hover:opacity-70">Quick start</a>
          </nav>
          <div className="space-y-1.5 text-center text-[13px] text-background/60">
            <p>
              Developed by{" "}
              <a href={PORTFOLIO} target="_blank" rel="noreferrer" className="font-medium text-background underline hover:opacity-80">
                Dhyan Dev
              </a>{" "}
              ·{" "}
              <a href={`mailto:${EMAIL}`} className="underline hover:text-background">
                {EMAIL}
              </a>{" "}
              ·{" "}
              <a href={LINKS} target="_blank" rel="noreferrer" className="underline hover:text-background">
                links.dhyandev.sbs
              </a>
            </p>
            <p className="text-background/45">Template code: MIT. JupyterLite &amp; Pyodide: Modified BSD.</p>
          </div>
        </Container>
        <p
          aria-hidden
          className="pointer-events-none absolute -bottom-[0.35em] left-1/2 w-full -translate-x-1/2 select-none text-center font-display text-[clamp(64px,14.5vw,270px)] font-bold leading-none tracking-[-0.05em] text-wordmark"
        >
          JupyterLite
        </p>
      </div>
    </footer>
  );
}
