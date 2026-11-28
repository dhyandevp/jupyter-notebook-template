"use client";

import { useRef, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Logo } from "./icons";

interface EasterEggLogoProps {
  className?: string;
  href?: string;
  "aria-label"?: string;
}

export function EasterEggLogo({
  className = "h-6 w-11",
  href = "#top",
  "aria-label": ariaLabel = "JupyterLite Web Integration home",
}: EasterEggLogoProps) {
  const [open, setOpen] = useState(false);
  const tapCountRef = useRef(0);
  const lastTapTimeRef = useRef(0);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const now = Date.now();
    // If tapped within 2 seconds of the previous tap, increment; otherwise start at 1
    if (now - lastTapTimeRef.current < 2000) {
      tapCountRef.current += 1;
    } else {
      tapCountRef.current = 1;
    }
    lastTapTimeRef.current = now;

    if (tapCountRef.current > 1) {
      // Prevent anchor jump while repeatedly tapping
      e.preventDefault();
    }

    if (tapCountRef.current >= 7) {
      e.preventDefault();
      setOpen(true);
      tapCountRef.current = 0;
    }
  };

  return (
    <>
      <a
        href={href}
        onClick={handleClick}
        aria-label={ariaLabel}
        className="group inline-flex items-center text-ink transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink cursor-pointer"
      >
        <Logo className={className} />
      </a>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[420px] rounded-[32px] border border-hairline bg-background p-6 shadow-2xl sm:p-8">
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-5 flex size-16 items-center justify-center rounded-[20px] bg-surface ring-1 ring-hairline shadow-xs">
              <Logo className="h-6 w-11 text-ink" />
              <span className="absolute -right-1.5 -top-1.5 flex size-6 items-center justify-center rounded-full bg-ink text-[12px] font-bold text-background shadow-xs">
                7
              </span>
            </div>

            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-pill px-3 py-1 text-[12px] font-semibold text-subtle">
              🥚 Easter Egg Unlocked
            </span>

            <DialogTitle className="font-display text-[24px] font-bold tracking-tight text-ink">
              What does JLI stand for?
            </DialogTitle>

            <DialogDescription className="mt-1 text-[14px] text-subtle">
              You tapped the logo 7 times! Here is the full form of the monogram:
            </DialogDescription>

            <div className="mt-6 w-full space-y-3 rounded-[20px] bg-surface p-4 text-left">
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-[12px] bg-ink font-display text-[16px] font-bold text-background">
                  J
                </span>
                <div>
                  <p className="font-display text-[15px] font-semibold text-ink">Jupyter</p>
                  <p className="text-[12px] text-subtle">Interactive computational notebooks</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-[12px] bg-ink font-display text-[16px] font-bold text-background">
                  L
                </span>
                <div>
                  <p className="font-display text-[15px] font-semibold text-ink">Lite</p>
                  <p className="text-[12px] text-subtle">Lightweight, static, zero backend</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-[12px] bg-ink font-display text-[16px] font-bold text-background">
                  I
                </span>
                <div>
                  <p className="font-display text-[15px] font-semibold text-ink">
                    Integration <span className="text-[13px] font-normal text-subtle">(or Interface / In-browser)</span>
                  </p>
                  <p className="text-[12px] text-subtle">Web integration running client-side</p>
                </div>
              </div>
            </div>

            <p className="mt-4 text-[13px] text-subtle">
              Created by{" "}
              <a href="https://dhyandev.sbs" target="_blank" rel="noreferrer" className="font-semibold text-ink underline hover:opacity-80">
                Dhyan Dev
              </a>{" "}
              ·{" "}
              <a href="https://links.dhyandev.sbs" target="_blank" rel="noreferrer" className="underline hover:text-ink">
                links.dhyandev.sbs
              </a>
            </p>

            <div className="mt-6 w-full">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-full cursor-pointer rounded-full bg-ink py-2.5 font-display text-[14px] font-semibold text-background transition-opacity hover:opacity-90 active:scale-[0.98]"
              >
                Got it!
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
