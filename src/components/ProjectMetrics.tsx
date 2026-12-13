import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { ProjectKpiWidget } from "../data/portfolioData";

interface ProjectMetricsProps {
  kpis: ProjectKpiWidget[];
  accent: "cyan" | "purple" | "emerald";
  isHovered?: boolean;
  compact?: boolean;
}

const ACCENT_CLASSES: Record<
  "cyan" | "purple" | "emerald",
  { border: string; delta: string; pill: string }
> = {
  cyan: {
    border: "border-[#00D4FF]/28",
    delta: "#00D4FF",
    pill: "border-[#00D4FF]/35 bg-[#00D4FF]/10 text-[#00D4FF]",
  },
  purple: {
    border: "border-[#8B5CF6]/30",
    delta: "#C4B5FD",
    pill: "border-[#8B5CF6]/35 bg-[#8B5CF6]/12 text-[#C4B5FD]",
  },
  emerald: {
    border: "border-emerald-400/28",
    delta: "#10B981",
    pill: "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
  },
};

function AnimatedMetricValue({ rawValue }: { rawValue: string }) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  // Match simple leading-numeric strings cleanly (e.g. "$817,860", "21,350", "$233,000", "$59.76")
  const match = rawValue.match(/^(\$?)([\d,]+(?:\.\d+)?)$/);
  const [display, setDisplay] = useState(rawValue);

  useEffect(() => {
    if (!match || !inView || prefersReducedMotion) return;
    const prefix = match[1];
    const targetNum = Number(match[2].replace(/,/g, ""));
    const decimals = match[2].includes(".") ? match[2].split(".")[1].length : 0;

    let rafId = 0;
    const start = performance.now();
    const duration = 700;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = targetNum * eased;
      const formatted =
        decimals > 0
          ? val.toFixed(decimals)
          : Math.round(val).toLocaleString("en-US");
      setDisplay(`${prefix}${formatted}`);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(rawValue);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, prefersReducedMotion, rawValue]);

  return (
    <span ref={ref} className="font-display text-sm font-bold tabular-nums text-[#F8FAFC] sm:text-base">
      {prefersReducedMotion ? rawValue : display}
    </span>
  );
}

export function ProjectMetrics({
  kpis,
  accent,
  isHovered = false,
  compact = false,
}: ProjectMetricsProps) {
  const prefersReducedMotion = useReducedMotion();
  const styles = ACCENT_CLASSES[accent];

  return (
    <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-3 sm:gap-2.5">
      {kpis.map((kpi, idx) => (
        <motion.div
          key={kpi.label}
          animate={
            !prefersReducedMotion && isHovered
              ? { y: idx % 2 === 0 ? -2 : -4 }
              : { y: 0 }
          }
          transition={{ duration: 0.25, delay: idx * 0.03 }}
          className={`rounded-xl border bg-[#070910]/78 backdrop-blur-md ${styles.border} ${
            compact ? "p-2.5" : "p-3"
          }`}
        >
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#B8C5D6]">
            {kpi.label}
          </p>
          <div className="mt-1 flex flex-wrap items-baseline justify-between gap-1">
            <AnimatedMetricValue rawValue={kpi.value} />
            <span
              className="font-mono text-[10px] font-semibold"
              style={{ color: styles.delta }}
            >
              {kpi.delta}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
