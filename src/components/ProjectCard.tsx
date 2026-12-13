import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, CheckCircle2, ExternalLink, Sparkles } from "lucide-react";
import {
  useCallback,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import { projectCardVariant } from "../animations/projectVariants";
import type { ProjectCaseStudy } from "../data/portfolioData";
import { GithubIcon } from "./BrandIcons";
import { DashboardPreview } from "./DashboardPreview";
import { MagneticButton } from "./MagneticButton";

interface ProjectCardProps {
  project: ProjectCaseStudy;
  index: number;
  isFlagship?: boolean;
  onExplore: (project: ProjectCaseStudy) => void;
}

const POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribePointer(cb: () => void) {
  const mql = window.matchMedia(POINTER_QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getPointerSnapshot() {
  return window.matchMedia(POINTER_QUERY).matches;
}

const CARD_THEMES = {
  cyan: {
    numText: "text-[#00D4FF] drop-shadow-[0_0_10px_rgba(0,212,255,0.45)]",
    borderGrad: "rgba(0,212,255,0.68), rgba(56,189,248,0.45) 45%",
    spotGrad: "rgba(0, 212, 255, 0.09), rgba(56, 189, 248, 0.05) 45%",
    shadowHover:
      "hover:shadow-[0_28px_80px_-20px_rgba(0,212,255,0.26),0_16px_46px_-20px_rgba(56,189,248,0.22)]",
    badge: "border-[#00D4FF]/40 bg-[#00D4FF]/12 text-[#00D4FF]",
    ctaGrad: "from-[#00D4FF] to-[#38BDF8]",
    tagText: "text-[#00D4FF]",
  },
  purple: {
    numText: "text-[#C4B5FD] drop-shadow-[0_0_10px_rgba(139,92,246,0.55)]",
    borderGrad: "rgba(139,92,246,0.7), rgba(0,212,255,0.4) 45%",
    spotGrad: "rgba(139, 92, 246, 0.1), rgba(0, 212, 255, 0.05) 45%",
    shadowHover:
      "hover:shadow-[0_28px_80px_-20px_rgba(139,92,246,0.3),0_16px_46px_-20px_rgba(0,212,255,0.18)]",
    badge: "border-[#8B5CF6]/45 bg-[#8B5CF6]/15 text-[#E9D5FF]",
    ctaGrad: "from-[#8B5CF6] to-[#00D4FF]",
    tagText: "text-[#C4B5FD]",
  },
  emerald: {
    numText: "text-emerald-300 drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]",
    borderGrad: "rgba(16,185,129,0.68), rgba(20,184,166,0.45) 45%",
    spotGrad: "rgba(16, 185, 129, 0.09), rgba(20, 184, 166, 0.05) 45%",
    shadowHover:
      "hover:shadow-[0_28px_80px_-20px_rgba(16,185,129,0.24),0_16px_46px_-20px_rgba(20,184,166,0.22)]",
    badge: "border-emerald-400/40 bg-emerald-400/12 text-emerald-300",
    ctaGrad: "from-emerald-400 to-teal-300",
    tagText: "text-emerald-300",
  },
};

export function ProjectCard({
  project,
  index,
  isFlagship = false,
  onExplore,
}: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasFinePointer = useSyncExternalStore(
    subscribePointer,
    getPointerSnapshot,
    () => false
  );
  const enableDesktopMotion = hasFinePointer && !prefersReducedMotion;

  const cardRef = useRef<HTMLElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rotateX, { stiffness: 220, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 220, damping: 24 });

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      if (!enableDesktopMotion || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;
      setPointer({ x: relX, y: relY });

      const pctX = relX / rect.width - 0.5;
      const pctY = relY / rect.height - 0.5;
      rotateX.set(-pctY * 4.2);
      rotateY.set(pctX * 4.2);
    },
    [enableDesktopMotion, rotateX, rotateY]
  );

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  }, [rotateX, rotateY]);

  const handleRepoClick = () => {
    if (project.githubUrl) {
      window.open(project.githubUrl, "_blank", "noopener,noreferrer");
    }
  };

  const isAlternating = !isFlagship && index % 2 === 1;
  const theme = CARD_THEMES[project.accent];

  return (
    <motion.article
      ref={cardRef}
      layout
      custom={index}
      variants={projectCardVariant}
      initial="hidden"
      whileInView="visible"
      exit="exit"
      viewport={{ once: true, amount: 0.1 }}
      whileHover={enableDesktopMotion ? { y: -7 } : undefined}
      style={
        enableDesktopMotion
          ? {
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
              transformPerspective: 1200,
            }
          : undefined
      }
      onMouseEnter={() => enableDesktopMotion && setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative flex h-full flex-col rounded-[24px] p-[1px] transition-shadow duration-500 ${theme.shadowHover} ${
        isFlagship ? "lg:col-span-2" : ""
      }`}
    >
      {/* Animated / Cursor-Responsive Gradient Border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[24px] transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0.38,
          background: isHovered
            ? `radial-gradient(380px circle at ${pointer.x}px ${pointer.y}px, ${theme.borderGrad}, rgba(255,255,255,0.08) 75%)`
            : "linear-gradient(135deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04))",
        }}
      />

      {/* Card Glass Surface */}
      <div className="relative z-10 flex h-full flex-col justify-between overflow-hidden rounded-[23px] bg-[#0B1020]/96 p-4 backdrop-blur-2xl sm:p-7">
        {/* Desktop Cursor-Following Spotlight */}
        {enableDesktopMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: isHovered ? 1 : 0,
              background: `radial-gradient(480px circle at ${pointer.x}px ${pointer.y}px, ${theme.spotGrad}, transparent 72%)`,
            }}
          />
        )}

        {/* TOP AREA */}
        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span className={`font-mono text-sm font-bold tracking-widest ${theme.numText}`}>
              {project.number}
            </span>
            <span className="h-3.5 w-px bg-white/15" />
            <span className="rounded-full border border-white/15 bg-[#070912]/85 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F8FAFC]">
              {project.category}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-xs font-medium ${theme.badge}`}
            >
              <Sparkles className="h-3 w-3" />
              {project.highlightTag}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onExplore(project)}
            aria-label={`Open ${project.title} case study`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-[#070912]/80 text-[#94A3B8] transition-all duration-300 group-hover:border-white/30 group-hover:text-white"
          >
            <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Main Body: Horizontal Flagship Split vs. Vertical Alternating Showcase */}
        <div
          className={`relative z-10 mt-5 flex flex-1 flex-col gap-6 ${
            isFlagship
              ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-8"
              : isAlternating
              ? "lg:flex-col-reverse"
              : ""
          }`}
        >
          {/* VISUAL AREA */}
          <div
            onClick={() => onExplore(project)}
            className={`relative cursor-pointer overflow-hidden rounded-2xl transition-transform duration-500 ease-out group-hover:scale-[1.015] ${
              isFlagship ? "lg:col-span-7" : ""
            }`}
          >
            <DashboardPreview
              project={project}
              mode="card"
              isHovered={isHovered}
            />
          </div>

          {/* CONTENT AREA */}
          <div className={isFlagship ? "flex flex-col justify-between lg:col-span-5" : ""}>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`font-mono text-xs uppercase tracking-[0.14em] ${theme.tagText}`}>
                  {project.projectType}
                </span>
                <span className="rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-0.5 font-mono text-xs text-[#CBD5E1]">
                  {project.datasetSizeBadge}
                </span>
              </div>

              <h3
                className={`mt-2 font-display font-bold tracking-tight text-[#F8FAFC] transition-colors duration-300 ${
                  isFlagship ? "text-2xl sm:text-3xl" : "text-2xl"
                }`}
              >
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                {project.shortDescription}
              </p>

              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#070912]/75 px-3.5 py-2.5 text-xs">
                <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${theme.tagText}`} />
                <p className="text-[#E2E8F0]">
                  <span className={`font-mono text-xs font-semibold uppercase tracking-wider ${theme.tagText}`}>
                    KEY FINDING:{" "}
                  </span>
                  {project.problemSolved}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tools.map((tool, tIdx) => (
                  <span
                    key={tool}
                    style={{ transitionDelay: `${tIdx * 30}ms` }}
                    className="rounded-lg border border-white/12 bg-[#070912]/85 px-2.5 py-1 font-mono text-xs text-[#F8FAFC] transition-all duration-300 group-hover:border-white/25"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {isFlagship && (
              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
                <MagneticButton
                  onClick={() => onExplore(project)}
                  className={`group/btn inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r ${theme.ctaGrad} px-4 py-2.5 text-xs font-bold text-[#070912] shadow-[0_0_24px_rgba(0,212,255,0.28)] transition-shadow hover:shadow-[0_0_34px_rgba(0,212,255,0.45)]`}
                >
                  <span>View Details</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </MagneticButton>

                <MagneticButton
                  onClick={handleRepoClick}
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-[#070912]/80 px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-white/35"
                >
                  <GithubIcon className="h-3.5 w-3.5 text-[#00D4FF]" />
                  <span>GitHub Repository</span>
                </MagneticButton>
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM AREA for asymmetrical cards 02 & 03 */}
        {!isFlagship && (
          <div className="relative z-10 mt-6 border-t border-white/10 pt-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <MagneticButton
                onClick={() => onExplore(project)}
                className={`group/btn inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r ${theme.ctaGrad} px-4 py-2.5 text-xs font-bold text-[#070912] shadow-[0_0_24px_rgba(0,212,255,0.22)] transition-shadow hover:shadow-[0_0_34px_rgba(139,92,246,0.38)]`}
              >
                <span>View Details</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                onClick={handleRepoClick}
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-[#070912]/80 px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-white/35"
              >
                <GithubIcon className={`h-3.5 w-3.5 ${theme.tagText}`} />
                <span>GitHub Repository</span>
              </MagneticButton>
            </div>
          </div>
        )}
      </div>
    </motion.article>
  );
}
