import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Layers } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { sectionFadeUp } from "../animations/projectVariants";
import {
  PORTFOLIO_DATA,
  type ProjectCaseStudy,
  type ProjectFilterCategory,
} from "../data/portfolioData";
import { CaseStudyPage } from "./CaseStudyPage";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilters } from "./ProjectFilters";

const SUBTLE_PARTICLES = [
  { top: "10%", left: "9%", color: "#00D4FF", delay: 0 },
  { top: "28%", left: "92%", color: "#8B5CF6", delay: 0.8 },
  { top: "62%", left: "6%", color: "#10B981", delay: 1.4 },
  { top: "82%", left: "90%", color: "#00D4FF", delay: 0.5 },
];

function getProjectFromPathname(): ProjectCaseStudy | null {
  if (typeof window === "undefined") return null;
  const match = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (!match) return null;
  return (
    PORTFOLIO_DATA.projects.items.find((item) => item.id === match[1]) ?? null
  );
}

export function ProjectSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const [activeFilter, setActiveFilter] =
    useState<ProjectFilterCategory>("ALL PROJECTS");
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(() => getProjectFromPathname());

  // Subtle background scroll parallax for ambient lights
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  const allProjects = PORTFOLIO_DATA.projects.items;
  const filteredProjects =
    activeFilter === "ALL PROJECTS"
      ? allProjects
      : allProjects.filter((item) =>
          item.filterTags.some((tag) => tag === activeFilter)
        );

  useEffect(() => {
    const onPopState = () => {
      setSelectedProject(getProjectFromPathname());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const handleOpenProject = useCallback((project: ProjectCaseStudy) => {
    setSelectedProject(project);
    const targetPath = `/projects/${project.id}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ projectId: project.id }, "", targetPath);
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    if (window.location.pathname.startsWith("/projects/")) {
      window.history.pushState(null, "", "/#projects");
    }
  }, []);

  const headingParts = PORTFOLIO_DATA.projects.heading.split(" ");
  const lastWord = headingParts[headingParts.length - 1];
  const leadingWords = headingParts.slice(0, -1).join(" ");

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-hidden bg-[#070910] py-14 sm:py-16"
    >
      {/* Top & Bottom Section Hairline Dividers */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />

      {/* Background Grid, Noise & Parallax Ambient Lighting */}
      <div className="pointer-events-none absolute inset-0 bg-data-grid opacity-55" />
      <div className="pointer-events-none absolute inset-0 bg-noise-subtle opacity-50" />

      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: glowY }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -left-24 top-12 h-[420px] w-[420px] rounded-full bg-[#00D4FF]/12 blur-[150px]" />
        <div className="absolute -right-24 top-1/3 h-[420px] w-[420px] rounded-full bg-[#8B5CF6]/13 blur-[155px]" />
        <div className="absolute bottom-8 left-1/3 h-[340px] w-[340px] rounded-full bg-emerald-400/8 blur-[150px]" />
      </motion.div>

      {/* Subtle Floating Data Particles (desktop only, reduced-motion safe) */}
      {!prefersReducedMotion &&
        SUBTLE_PARTICLES.map((pt, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            style={{ top: pt.top, left: pt.left, backgroundColor: pt.color }}
            animate={{ y: [-6, 6, -6], opacity: [0.25, 0.75, 0.25] }}
            transition={{
              duration: 5 + i * 0.6,
              repeat: Infinity,
              delay: pt.delay,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute hidden h-1.5 w-1.5 rounded-full shadow-[0_0_10px_currentColor] sm:block"
          />
        ))}

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Intro */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <motion.div
              custom={0}
              variants={sectionFadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#0E1424]/85 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#00D4FF]"
            >
              <span className="font-bold text-white">{PORTFOLIO_DATA.projects.index}</span>
              <span className="text-[#94A3B8]">&mdash;</span>
              <span>{PORTFOLIO_DATA.projects.eyebrow}</span>
            </motion.div>

            <motion.h2
              custom={0.08}
              variants={sectionFadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-5 font-display text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.06] tracking-tight text-[#F8FAFC]"
            >
              {leadingWords}{" "}
              <span className="gradient-text-analytics">{lastWord}</span>
            </motion.h2>

            <motion.p
              custom={0.14}
              variants={sectionFadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base"
            >
              {PORTFOLIO_DATA.projects.subtitle}
            </motion.p>
          </div>

          {/* Dynamic Project Count Indicator */}
          <motion.div
            custom={0.2}
            variants={sectionFadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex items-center gap-3 self-start rounded-2xl border border-white/12 bg-[#0E1424]/90 px-4 py-3 backdrop-blur-md lg:self-end"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00D4FF]/30 bg-[#00D4FF]/10 text-[#00D4FF]">
              <Layers className="h-4 w-4" />
            </div>
            <div>
              <div className="font-mono text-sm font-bold tabular-nums text-[#F8FAFC]">
                0{filteredProjects.length}{" "}
                <span className="text-[#CBD5E1]">/ 0{allProjects.length}</span>
              </div>
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#B8C5D6]">
                Active Case Studies
              </div>
            </div>
          </motion.div>
        </div>

        {/* Category Filter Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <ProjectFilters
            filters={PORTFOLIO_DATA.projects.filters}
            activeFilter={activeFilter}
            onSelect={setActiveFilter}
          />

          {activeFilter !== "ALL PROJECTS" && (
            <button
              type="button"
              onClick={() => setActiveFilter("ALL PROJECTS")}
              className="font-mono text-xs text-[#00D4FF] underline underline-offset-4 transition-colors hover:text-white"
            >
              Reset Filter
            </button>
          )}
        </div>

        {/* Asymmetrical Editorial Showcase Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                isFlagship={filteredProjects.length === 3 && idx === 0}
                onExplore={handleOpenProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Overlay / Route View */}
      <CaseStudyPage
        project={selectedProject}
        allProjects={allProjects}
        onSelectProject={handleOpenProject}
        onClose={handleCloseProject}
      />
    </section>
  );
}
