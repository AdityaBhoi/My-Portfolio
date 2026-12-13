import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, ChevronLeft, ChevronRight, ExternalLink, Eye, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

type CredentialCategory = "all" | "course" | "simulation";

interface CarouselCredential {
  id: string;
  kind: Exclude<CredentialCategory, "all">;
  name: string;
  issuer: string;
  completionDate: string;
  badgeText: string;
  credentialId?: string;
  verifyUrl?: string;
  image: string;
  summary: string;
}

export function Certifications() {
  const prefersReducedMotion = useReducedMotion();
  const [category, setCategory] = useState<CredentialCategory>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewCert, setPreviewCert] = useState<CarouselCredential | null>(null);

  const allCredentials = useMemo<CarouselCredential[]>(() => {
    const courseCerts: CarouselCredential[] = PORTFOLIO_DATA.certifications.items.map((c) => ({
      id: c.id,
      kind: "course",
      name: c.name,
      issuer: c.issuer,
      completionDate: c.completionDate,
      badgeText: c.status,
      credentialId: c.credentialId,
      verifyUrl: c.verifyUrl || undefined,
      image: c.image,
      summary: c.verifyUrl
        ? `Issued by ${c.issuer} on ${c.completionDate}. Includes certificate preview and verification link.`
        : `Issued by ${c.issuer} on ${c.completionDate}. Verified certificate preview available above.`,
    }));

    const simulationCerts: CarouselCredential[] = PORTFOLIO_DATA.experience.entries
      .filter((e) => Boolean(e.certificateImage))
      .map((e) => ({
        id: e.id,
        kind: "simulation",
        name: e.title,
        issuer: e.organization,
        completionDate: e.duration,
        badgeText: e.badgeLabel,
        image: e.certificateImage as string,
        summary: e.achievements[0] ?? e.responsibilities[0] ?? "",
      }));

    return [...courseCerts, ...simulationCerts];
  }, []);

  const courseCount = allCredentials.filter((c) => c.kind === "course").length;
  const simulationCount = allCredentials.filter((c) => c.kind === "simulation").length;

  const credentials = useMemo(() => {
    if (category === "all") return allCredentials;
    return allCredentials.filter((c) => c.kind === category);
  }, [allCredentials, category]);

  const total = credentials.length;
  const safeIdx = total > 0 ? activeIndex % total : 0;
  const activeCert = credentials[safeIdx];

  const handleCategoryChange = (next: CredentialCategory) => {
    setCategory(next);
    setActiveIndex(0);
  };

  const stepCarousel = useCallback(
    (delta: number) => {
      if (total === 0) return;
      setActiveIndex((prev) => (prev + delta + total) % total);
    },
    [total]
  );

  useEffect(() => {
    if (!previewCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previewCert]);

  return (
    <section
      id="certifications"
      className="relative scroll-mt-24 overflow-hidden bg-[#070912] py-14 sm:py-16"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-[#00D4FF]/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Consistent Count Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#00D4FF]">
            <span aria-hidden="true">&#9670;</span>
            <span>
              05 &mdash; {allCredentials.length} Verified Credentials ({courseCount} Certificates &bull; {simulationCount} Simulations)
            </span>
            <span aria-hidden="true">&#9670;</span>
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            <span className="text-white">Certifi</span>
            <span className="gradient-text-analytics">cations</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            {PORTFOLIO_DATA.certifications.subtitle}
          </p>

          {/* Filter Tabs Synced to Exact Counts */}
          <div
            role="tablist"
            aria-label="Filter credentials by category"
            className="mt-6 inline-flex flex-wrap justify-center gap-2 rounded-2xl border border-white/10 bg-[#0E1424]/85 p-1.5"
          >
            {[
              { id: "all" as const, label: `All (${allCredentials.length})` },
              { id: "course" as const, label: `Course Certificates (${courseCount})` },
              { id: "simulation" as const, label: `Forage Simulations (${simulationCount})` },
            ].map((tab) => {
              const selected = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`rounded-xl px-3.5 py-2 font-mono text-xs transition-all ${
                    selected
                      ? "bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6] font-bold text-[#070912]"
                      : "text-[#CBD5E1] hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Clean Unclipped 3D Perspective Stage (Center + Left/Right Flanking Cards Only) */}
        <div
          className="relative mt-10 flex items-center justify-center"
          style={{ perspective: "1300px" }}
        >
          <button
            type="button"
            onClick={() => stepCarousel(-1)}
            aria-label="Previous certificate"
            className="absolute left-0 z-40 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0E1424]/95 text-white shadow-lg backdrop-blur-md transition-all hover:border-[#00D4FF]/70 hover:text-[#00D4FF] sm:left-2 sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          <div className="relative flex h-[430px] w-full max-w-5xl items-center justify-center overflow-hidden px-10 sm:h-[460px] sm:px-14">
            {credentials.map((cert, idx) => {
              let rel = idx - safeIdx;
              if (rel > total / 2) rel -= total;
              if (rel < -total / 2) rel += total;

              const absRel = Math.abs(rel);
              const isVisible = absRel <= 1;
              const isCenter = rel === 0;

              const xOffset = rel * 270;
              const scale = isCenter ? 1 : 0.85;
              const rotateY = isCenter ? 0 : rel > 0 ? -20 : 20;
              const opacity = isCenter ? 1 : absRel === 1 ? 0.72 : 0;
              const zIndex = isCenter ? 30 : absRel === 1 ? 20 : 0;

              return (
                <motion.article
                  key={cert.id}
                  initial={false}
                  animate={{
                    x: xOffset,
                    scale,
                    rotateY: prefersReducedMotion ? 0 : rotateY,
                    opacity,
                    zIndex,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 26,
                  }}
                  onClick={() => {
                    if (isCenter) {
                      setPreviewCert(cert);
                    } else if (isVisible) {
                      setActiveIndex(idx);
                    }
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                  className={`absolute w-[236px] cursor-pointer overflow-hidden rounded-2xl border bg-[#0E1424]/95 backdrop-blur-xl transition-colors sm:w-[340px] ${
                    isCenter
                      ? "border-[#00D4FF]/75 shadow-[0_0_45px_rgba(0,212,255,0.24)]"
                      : "hidden border-white/12 shadow-xl md:block"
                  }`}
                >
                  <div className="relative aspect-[16/11] w-full bg-white p-1.5">
                    <img
                      src={cert.image}
                      alt={`${cert.name} certificate`}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                    <span
                      className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border bg-[#070912]/90 px-2.5 py-1 font-mono text-[11px] backdrop-blur-md ${
                        cert.kind === "simulation"
                          ? "border-[#8B5CF6]/50 text-[#C4B5FD]"
                          : "border-emerald-400/40 text-emerald-300"
                      }`}
                    >
                      <Award className="h-3 w-3" />
                      {cert.badgeText}
                    </span>
                  </div>

                  <div className="border-t border-white/10 bg-gradient-to-b from-[#0E1424] to-[#070912] p-4 sm:p-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#00D4FF]">
                      {cert.issuer} &bull; {cert.completionDate}
                    </p>
                    <h3 className="mt-1.5 line-clamp-2 font-display text-base font-bold text-white sm:text-lg">
                      {cert.name}
                    </h3>

                    {isCenter ? (
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPreviewCert(cert);
                          }}
                          aria-label={`Preview ${cert.name} certificate`}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.05] px-3 py-2 font-mono text-xs font-semibold text-white transition-colors hover:border-[#00D4FF]/60 hover:text-[#00D4FF]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>View Certificate</span>
                        </button>
                        {cert.verifyUrl && (
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6] px-3 py-2 font-mono text-xs font-bold text-[#070912]"
                          >
                            <span>Verify</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    ) : (
                      <p className="mt-3 font-mono text-xs text-[#94A3B8]">
                        Click card to focus
                      </p>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => stepCarousel(1)}
            aria-label="Next certificate"
            className="absolute right-0 z-40 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0E1424]/95 text-white shadow-lg backdrop-blur-md transition-all hover:border-[#00D4FF]/70 hover:text-[#00D4FF] sm:right-2 sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>

        {/* Active Credential Caption + Pagination Indicators */}
        {activeCert && (
          <div className="mt-6 text-center">
            <h3 className="font-display text-lg font-bold text-white sm:text-xl">
              {activeCert.name}
            </h3>
            <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
              {activeCert.summary}
            </p>
            {activeCert.credentialId && (
              <p className="mt-1 font-mono text-xs text-[#00D4FF]">
                {activeCert.credentialId}
              </p>
            )}

            <div
              role="tablist"
              aria-label="Select certificate slide"
              className="mt-5 flex items-center justify-center gap-2"
            >
              {credentials.map((c, idx) => {
                const active = idx === safeIdx;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Show ${c.name}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      active
                        ? "w-7 bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6] shadow-[0_0_10px_rgba(0,212,255,0.6)]"
                        : "w-2 bg-white/25 hover:bg-white/50"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Certificate Lightbox Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            key="cert-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${previewCert.name} certificate`}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setPreviewCert(null)}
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
                    {previewCert.issuer} &bull; {previewCert.completionDate}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                    {previewCert.name}
                  </h3>
                  {previewCert.credentialId && (
                    <p className="mt-0.5 font-mono text-xs text-[#CBD5E1]">
                      {previewCert.credentialId}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close certificate preview"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#070912] text-[#CBD5E1] transition-colors hover:border-[#00D4FF]/60 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-white/12 bg-white p-2">
                <img
                  src={previewCert.image}
                  alt={previewCert.name}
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
