import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA, type AchievementCounter } from "../data/portfolioData";
import { SectionHeading } from "./SectionHeading";

function CounterCell({
  item,
  delay,
}: {
  item: AchievementCounter;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;

    if (prefersReducedMotion) {
      rafId = requestAnimationFrame(() => setVal(item.value));
      return () => cancelAnimationFrame(rafId);
    }

    const start = performance.now();
    const duration = 900;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(eased * item.value));
      if (t < 1) rafId = requestAnimationFrame(tick);
    };

    const timer = setTimeout(() => {
      rafId = requestAnimationFrame(tick);
    }, delay);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
    };
  }, [delay, inView, item.value, prefersReducedMotion]);

  return (
    <div ref={ref} className="group px-5 py-5 transition-colors hover:bg-white/[0.025]">
      <div className="font-display text-3xl font-bold tabular-nums tracking-tight text-white sm:text-4xl">
        {val}
        <span className="gradient-text-analytics">{item.suffix}</span>
      </div>
      <p className="mt-1.5 text-xs font-semibold text-white">{item.label}</p>
      <p className="mt-0.5 font-mono text-xs text-[#B8C5D6]">{item.detail}</p>
    </div>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-[#070912] py-12 sm:py-16"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-[#00D4FF]/8 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          label="About Me"
          title={PORTFOLIO_DATA.about.heading}
          highlightWords={2}
          align="left"
        />

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto flex w-full max-w-sm items-center justify-center lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-[#00D4FF]/20 to-[#8B5CF6]/20 blur-[70px]"
            />

            <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
              <div
                aria-hidden="true"
                className="animate-spin-orbit absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#00D4FF_0deg,transparent_110deg,#8B5CF6_200deg,transparent_320deg,#00D4FF_360deg)] p-[2px]"
              >
                <div className="h-full w-full rounded-full bg-[#070912]" />
              </div>

              <div className="relative h-[90%] w-[90%] overflow-hidden rounded-full border border-white/15 bg-[#0E1424]">
                <img
                  src={PORTFOLIO_DATA.about.portraitImage}
                  alt={`${PORTFOLIO_DATA.identity.name} — Data Analyst`}
                  loading="lazy"
                  className="h-full w-full scale-[1.03] object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 45%, transparent 46%, rgba(7, 9, 18, 0.55) 76%, rgba(7, 9, 18, 0.94) 100%)",
                  }}
                />
              </div>

              {PORTFOLIO_DATA.about.floatingTechs.map((tech, idx) => {
                const positions = [
                  "-left-3 top-6",
                  "-right-4 top-10",
                  "-left-4 bottom-10",
                  "-right-3 bottom-6",
                ];
                return (
                  <span
                    key={tech}
                    className={`glass-card absolute rounded-xl px-3 py-1.5 font-mono text-xs font-medium text-white shadow-lg transition-transform duration-300 hover:-translate-y-0.5 ${positions[idx]}`}
                  >
                    <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
                    {tech}
                  </span>
                );
              })}
            </div>
          </motion.div>

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55 }}
              className="max-w-2xl space-y-5 text-[15px] leading-[1.7] text-[#CBD5E1] sm:text-base"
            >
              {PORTFOLIO_DATA.about.introParagraphs.map((p, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "border-l-2 border-[#00D4FF] pl-4 text-base font-medium leading-relaxed text-[#F8FAFC] sm:pl-5 sm:text-lg"
                      : ""
                  }
                >
                  {p}
                </p>
              ))}
            </motion.div>

            <div className="mt-8 grid grid-cols-1 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#0E1424]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {PORTFOLIO_DATA.about.counters.map((item, idx) => (
                <CounterCell key={item.label} item={item} delay={idx * 75} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
