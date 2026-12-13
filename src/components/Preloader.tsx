import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

const BAR_HEIGHTS = [36, 64, 48, 86, 70, 96];

export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [dismissed, setDismissed] = useState(false);
  const startTimeRef = useRef<number | null>(null);

  const reduced = Boolean(prefersReducedMotion);
  const durationMs = reduced ? 320 : 1050;
  const holdAtCompleteMs = reduced ? 80 : 180;
  const exitDurationSec = reduced ? 0.25 : 0.65;

  useEffect(() => {
    if (!visible || dismissed) return;

    if (startTimeRef.current === null) {
      startTimeRef.current = performance.now();
    }
    const start = startTimeRef.current;

    let rafId = 0;
    let intervalId = 0;
    let hideTimerId = 0;
    let finished = false;

    const finishLoading = () => {
      if (finished) return;
      finished = true;
      setProgress(100);
      cancelAnimationFrame(rafId);
      clearInterval(intervalId);

      hideTimerId = window.setTimeout(() => {
        setVisible(false);
      }, holdAtCompleteMs);
    };

    const updateProgress = () => {
      const elapsed = Math.max(0, performance.now() - start);
      const linear = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - linear, 3);
      const next = Math.min(100, Math.round(eased * 100));

      setProgress((prev) => (next > prev ? next : prev));

      if (linear >= 1) {
        finishLoading();
        return true;
      }
      return false;
    };

    const tick = () => {
      if (!updateProgress()) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    // Fallback interval ensures progression continues even if rAF is throttled.
    intervalId = window.setInterval(updateProgress, 40);

    // Failsafe ensures the preloader never gets stuck below 100%.
    const failsafeId = window.setTimeout(
      finishLoading,
      durationMs + holdAtCompleteMs + 400
    );

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(intervalId);
      clearTimeout(hideTimerId);
      clearTimeout(failsafeId);
    };
  }, [dismissed, durationMs, holdAtCompleteMs, visible]);

  // Guarantee the preloader unmounts even if exit animation callbacks are skipped.
  useEffect(() => {
    if (visible || dismissed) return;
    const unmountTimerId = window.setTimeout(
      () => setDismissed(true),
      Math.round(exitDurationSec * 1000) + 200
    );
    return () => clearTimeout(unmountTimerId);
  }, [dismissed, exitDurationSec, visible]);

  if (dismissed) {
    return null;
  }

  return (
    <AnimatePresence onExitComplete={() => setDismissed(true)}>
      {visible && (
        <motion.div
          key="analytics-preloader"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: reduced ? 0 : "-100%",
            opacity: 0,
            transition: {
              duration: exitDurationSec,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          aria-live="polite"
          aria-label="Loading Data Analytics Portfolio"
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#070912] px-6 py-10 text-white ${
            progress >= 100 ? "pointer-events-none" : ""
          }`}
        >
          <div className="pointer-events-none absolute inset-0 bg-data-grid opacity-70" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00D4FF]/15 blur-[120px]" />

          <div className="relative z-10 flex w-full max-w-6xl items-center justify-between font-mono text-xs uppercase tracking-[0.22em] text-[#94A3B8]">
            <span>{PORTFOLIO_DATA.identity.brandTitle}</span>
            <span>Analytics Engine {"//"} {PORTFOLIO_DATA.identity.year}</span>
          </div>

          {/* Data-Viz Equalizer Motif + Counter */}
          <div className="relative z-10 flex flex-col items-center gap-6">
            <div className="flex h-20 items-end gap-2.5 rounded-2xl border border-white/10 bg-[#0E1424]/90 px-6 py-4 shadow-[0_0_40px_rgba(0,212,255,0.12)]">
              {BAR_HEIGHTS.map((height, idx) => (
                <span
                  key={idx}
                  style={{
                    height: `${Math.max(18, Math.round((height * progress) / 100))}%`,
                  }}
                  className="w-2.5 rounded-t-md bg-gradient-to-t from-[#8B5CF6] to-[#00D4FF] transition-[height] duration-100 ease-out"
                />
              ))}
            </div>

            <div className="text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#94A3B8]">
                Initializing Portfolio
              </p>
              <div className="mt-1 font-display text-5xl font-bold tabular-nums tracking-tight">
                {String(progress).padStart(2, "0")}
                <span className="text-[#00D4FF]">%</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 w-full max-w-md">
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
