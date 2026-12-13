import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Eye, GraduationCap, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA, type JourneyEntry } from "../data/portfolioData";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";

type TrackFilter = "all" | "simulation" | "education";

export function Experience() {
  const prefersReducedMotion = useReducedMotion();
  const [track, setTrack] = useState<TrackFilter>("all");
  const [previewEntry, setPreviewEntry] = useState<JourneyEntry | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const items =
    track === "all"
      ? PORTFOLIO_DATA.experience.entries
      : PORTFOLIO_DATA.experience.entries.filter((e) => e.track === track);

  useEffect(() => {
    if (!previewEntry) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewEntry(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previewEntry]);

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current || !lineRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "bottom 80%",
            scrub: 0.4,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, track]);

  return (
    <section
      id="education"
      className="relative scroll-mt-24 overflow-x-clip bg-[#070912] py-14 sm:py-16"
    >
      <div
        id="experience"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 scroll-mt-24"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                index="04"
                label="Simulations & Education"
                title={PORTFOLIO_DATA.experience.heading}
                highlightWords={1}
                subtitle={PORTFOLIO_DATA.experience.subtitle}
                align="left"
              />

              <div className="mt-7 flex flex-wrap gap-2">
                {[
                  { id: "all" as const, label: "All Tracks" },
                  { id: "simulation" as const, label: "Virtual Simulations" },
                  { id: "education" as const, label: "Education" },
                ].map((tab) => {
                  const active = track === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setTrack(tab.id)}
                      className={`rounded-xl border px-3.5 py-2 font-mono text-xs transition-all ${
                        active
                          ? "border-[#00D4FF]/60 bg-[#00D4FF]/15 text-white shadow-[0_0_20px_rgba(0,212,255,0.18)]"
                          : "border-white/10 bg-[#0E1424]/80 text-[#94A3B8] hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div ref={containerRef} className="relative pl-7 sm:pl-11 lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-white/10 sm:left-4"
            />
            <div
              ref={lineRef}
              aria-hidden="true"
              className="absolute bottom-2 left-2.5 top-2 w-[2px] origin-top bg-gradient-to-b from-[#00D4FF] to-[#8B5CF6] shadow-[0_0_14px_rgba(0,212,255,0.65)] sm:left-4"
            />

            <div className="space-y-6">
              {items.map((item, idx) => {
                const isSim = item.track === "simulation";
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, delay: idx * 0.06 }}
                    className="relative"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -left-[27px] top-7 flex h-5 w-5 items-center justify-center rounded-full border border-[#00D4FF]/70 bg-[#070912] shadow-[0_0_16px_rgba(0,212,255,0.6)] sm:-left-[39px] sm:h-6 sm:w-6"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#00D4FF]" />
                    </div>

                    <SpotlightCard className="rounded-3xl border border-white/10 bg-[#0E1424] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-colors hover:border-[#00D4FF]/45">
                      <div className="relative z-10">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#00D4FF]">
                            {isSim ? (
                              <Award className="h-3.5 w-3.5" />
                            ) : (
                              <GraduationCap className="h-3.5 w-3.5 text-[#C4B5FD]" />
                            )}
                            {item.badgeLabel}
                          </span>
                          <span className="rounded-full border border-white/12 bg-[#070912]/80 px-3 py-1 font-mono text-xs text-[#CBD5E1]">
                            {item.duration}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-lg font-bold text-white sm:text-xl">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#C4B5FD]">
                          {item.organization}
                        </p>

                        <div className="mt-4 space-y-3">
                          <div>
                            <p className="font-mono text-xs uppercase tracking-wider text-[#B8C5D6]">
                              Scope &amp; Focus
                            </p>
                            <ul className="mt-1.5 space-y-1.5 text-sm text-[#CBD5E1]">
                              {item.responsibilities.map((r) => (
                                <li key={r} className="flex items-start gap-2">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D4FF]" />
                                  <span>{r}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <p className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                              {item.track === "education"
                                ? "PRACTICAL APPLICATION"
                                : "WHAT I DID"}
                            </p>
                            <ul className="mt-1.5 space-y-1.5 text-sm text-[#CBD5E1]">
                              {item.achievements.map((a) => (
                                <li key={a} className="flex items-start gap-2">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                                  <span>{a}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-col items-start gap-3.5 border-t border-white/10 pt-4">
                          <div className="flex flex-wrap gap-1.5">
                            {item.tools.map((tool) => (
                              <span
                                key={tool}
                                className="rounded-lg border border-white/12 bg-[#070912]/80 px-2.5 py-1 font-mono text-xs text-white/95"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>

                          {item.certificateImage && (
                            <button
                              type="button"
                              onClick={() => setPreviewEntry(item)}
                              className="inline-flex items-center gap-2 rounded-xl border border-[#00D4FF]/45 bg-[#00D4FF]/10 px-3.5 py-2 font-mono text-xs font-semibold text-[#00D4FF] transition-colors hover:bg-[#00D4FF] hover:text-[#070912]"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              <span>View Certificate</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Simulation Certificate Lightbox Modal */}
      <AnimatePresence>
        {previewEntry?.certificateImage && (
          <motion.div
            key="sim-cert-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${previewEntry.title} certificate`}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setPreviewEntry(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-3xl border border-white/15 bg-[#0C1222] p-5 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#00D4FF]">
                    {previewEntry.organization} &bull; {previewEntry.duration}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                    {previewEntry.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewEntry(null)}
                  aria-label="Close certificate preview"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#070912] text-[#CBD5E1] transition-colors hover:border-[#00D4FF]/60 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-white/12 bg-white p-2">
                <img
                  src={previewEntry.certificateImage}
                  alt={previewEntry.title}
                  className="mx-auto max-h-[70vh] w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
