import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, CopyIcon } from "./icons";

export const DEMO = "https://jupyterexam.pages.dev";
export const REPO = "https://github.com/dhyandevp/jupyter-notebook-template";
export const PORTFOLIO = "https://dhyandev.sbs";
export const LINKS = "https://links.dhyandev.sbs";
export const BLOG = "https://blog.dhyandev.sbs";
export const EMAIL = "dhyandevp@proton.me";
export const CONTACT_URL = "mailto:dhyandevp@proton.me";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1262px] px-5 lg:px-0 ${className}`}>{children}</div>;
}

export function PillLink({ href, children, variant = "primary", arrow, onClick }: { href?: string; children: ReactNode; variant?: "primary" | "secondary"; arrow?: boolean; onClick?: () => void }) {
  const cls = `inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-[15px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
    variant === "primary" ? "bg-ink text-background hover:bg-ink/85" : "bg-pill text-ink hover:bg-pill-hover"
  }`;
  const inner = <>{children}{arrow && <ArrowRight className="size-4" />}</>;
  if (onClick) return <button type="button" onClick={onClick} className={cls}>{inner}</button>;
  const ext = href?.startsWith("http");
  return <a href={href} className={cls} {...(ext ? { target: "_blank", rel: "noreferrer" } : {})}>{inner}</a>;
}

export function Reveal({
  children,
  className = "",
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(immediate);
  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [immediate]);
  return (
    <div ref={ref} className={`reveal ${shown ? "reveal-in" : ""} ${className}`}>
      {children}
    </div>
  );
}

const ToastCtx = createContext<(msg: string) => void>(() => {});
export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  const show = useCallback((m: string) => { setMsg(m); clearTimeout(t.current); t.current = setTimeout(() => setMsg(null), 1800); }, []);
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div role="status" aria-live="polite" className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-background transition-all duration-200 ${msg ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}>{msg}</div>
    </ToastCtx.Provider>
  );
}
export function useCopy() {
  const toast = useContext(ToastCtx);
  return (text: string) => { navigator.clipboard?.writeText(text).then(() => toast("Copied"), () => toast("Copy failed")); };
}

export function CodeBlock({ code, className = "" }: { code: string; className?: string }) {
  const copy = useCopy();
  return (
    <div className={`relative rounded-2xl bg-footer p-4 pr-12 font-mono text-[13px] leading-relaxed text-background/85 ${className}`}>
      <pre className="overflow-x-auto whitespace-pre-wrap break-all">{code}</pre>
      <button type="button" aria-label="Copy code" onClick={() => copy(code)} className="absolute right-3 top-3 rounded-lg p-1.5 text-background/60 transition-colors hover:bg-background/10 hover:text-background">
        <CopyIcon className="size-4" />
      </button>
    </div>
  );
}
