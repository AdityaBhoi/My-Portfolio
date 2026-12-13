import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Database,
  Download,
  LayoutDashboard,
  Lightbulb,
  Sparkles,
  Target,
  TrendingUp,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { modalSectionVariant } from "../animations/projectVariants";
import type { ProjectCaseStudy } from "../data/portfolioData";
import { GithubIcon } from "./BrandIcons";
import { DashboardPreview } from "./DashboardPreview";

interface CaseStudyPageProps {
  project: ProjectCaseStudy | null;
  allProjects: ProjectCaseStudy[];
  onSelectProject: (project: ProjectCaseStudy) => void;
  onClose: () => void;
}

const TOKEN_PATTERN =
  /(--.*$|#.*$|\/\/.*$|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\b(?:SELECT|FROM|JOIN|ON|GROUP BY|ORDER BY|PARTITION BY|WITH|AS|OVER|RANK|SUM|COUNT|ROUND|NULLIF|ASC|DESC|IMPORT|LAMBDA|TRANSFORM|FILLNA|AVERAGE|DISTINCTCOUNT|AVG|let|in)\b|\b\d+(?:\.\d+)?\b)/i;

function highlightCodeLine(line: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let rest = line;
  let key = 0;

  while (rest.length > 0) {
    const match = rest.match(TOKEN_PATTERN);
    if (!match || match.index === undefined) {
      parts.push(rest);
      break;
    }
    if (match.index > 0) {
      parts.push(rest.slice(0, match.index));
    }
    const token = match[0];
    let cls = "text-[#E2E8F0]";
    if (token.startsWith("--") || token.startsWith("#") || token.startsWith("//")) {
      cls = "text-[#64748B] italic";
    } else if (token.startsWith('"') || token.startsWith("'")) {
      cls = "text-emerald-300";
    } else if (/^\d/.test(token)) {
      cls = "text-amber-300";
    } else if (/^(RANK|SUM|ROUND|NULLIF|AVERAGE|DISTINCTCOUNT|transform|fillna|median|groupby)$/i.test(token)) {
      cls = "text-[#C4B5FD]";
    } else {
      cls = "font-semibold text-[#00D4FF]";
    }

    parts.push(
      <span key={key++} className={cls}>
        {token}
      </span>
    );
    rest = rest.slice(match.index + token.length);
  }

  return parts;
}

export function CaseStudyPage({
  project,
  allProjects,
  onSelectProject,
  onClose,
}: CaseStudyPageProps) {
  const [transitioning, setTransitioning] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  const currentIndex = project
    ? allProjects.findIndex((p) => p.id === project.id)
    : -1;

  const navigateProject = (dir: -1 | 1) => {
    if (currentIndex < 0 || allProjects.length === 0) return;
    const nextIdx =
      (currentIndex + dir + allProjects.length) % allProjects.length;
    setCopiedCode(false);
    setTransitioning(true);
    setTimeout(() => {
      onSelectProject(allProjects[nextIdx]);
      setTransitioning(false);
    }, 140);
  };

  const copyCodeSnippet = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="immersive-case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex flex-col bg-[#070910]/95 backdrop-blur-2xl"
        >
          {/* Sticky Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="sticky top-0 z-30 border-b border-white/10 bg-[#070910]/92 px-4 py-3.5 backdrop-blur-xl sm:px-8"
          >
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0E1424] px-3.5 py-2 font-mono text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#00D4FF]/60 hover:text-[#00D4FF]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Projects</span>
              </button>

              <div className="hidden items-center gap-2 font-mono text-xs text-[#CBD5E1] sm:flex">
                <span className="text-[#00D4FF]">{project.number}</span>
                <span>/</span>
                <span className="font-semibold text-[#F8FAFC]">{project.title}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigateProject(-1)}
                  aria-label="Previous project"
                  className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-[#0E1424] px-3 py-2 font-mono text-xs text-[#CBD5E1] transition-colors hover:border-[#00D4FF]/50 hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateProject(1)}
                  aria-label="Next project"
                  className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-[#0E1424] px-3 py-2 font-mono text-xs text-[#CBD5E1] transition-colors hover:border-[#8B5CF6]/50 hover:text-white"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="ml-1 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#0E1424] text-white transition-colors hover:border-[#00D4FF] hover:text-[#00D4FF]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Scrollable 10-Section Case Study Experience */}
          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="immersive-case-study-title"
            className="flex-1 overflow-y-auto px-4 py-8 sm:px-8 sm:py-10"
          >
            <div className="mx-auto max-w-5xl">
              {transitioning ? (
                <div className="animate-pulse space-y-5">
                  <div className="h-8 w-48 rounded-xl bg-[#0E1424]" />
                  <div className="h-12 w-2/3 rounded-2xl bg-[#0E1424]" />
                  <div className="h-72 w-full rounded-3xl bg-[#0E1424]" />
                </div>
              ) : (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Header Badges */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full border border-[#00D4FF]/40 bg-[#00D4FF]/12 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#00D4FF]">
                      {project.category}
                    </span>
                    <span className="rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-3 py-1 font-mono text-xs text-purple-200">
                      {project.projectType}
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#CBD5E1]">
                      {project.highlightTag}
                    </span>
                  </div>

                  <h3
                    id="immersive-case-study-title"
                    className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
                  >
                    {project.title}
                  </h3>

                  {/* Full-width Interactive React Dashboard Preview */}
                  <motion.div
                    custom={0}
                    variants={modalSectionVariant}
                    initial="hidden"
                    animate="visible"
                    className="mt-7"
                  >
                    <DashboardPreview project={project} mode="modal" isHovered />
                  </motion.div>

                  {/* 01 — Project Overview & 02 — Business Problem */}
                  <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
                    <motion.div
                      custom={1}
                      variants={modalSectionVariant}
                      initial="hidden"
                      animate="visible"
                      className="rounded-2xl border border-white/12 bg-[#0E1424]/90 p-6"
                    >
                      <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00D4FF]">
                        <Sparkles className="h-4 w-4" />
                        01 — Project Overview
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                        {project.modal.overview}
                      </p>
                    </motion.div>

                    <motion.div
                      custom={2}
                      variants={modalSectionVariant}
                      initial="hidden"
                      animate="visible"
                      className="rounded-2xl border border-white/12 bg-[#0E1424]/90 p-6"
                    >
                      <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C4B5FD]">
                        <Target className="h-4 w-4" />
                        02 — Business Problem
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                        {project.modal.scenario}
                      </p>
                    </motion.div>
                  </div>

                  {/* 03 — Dataset Information & 04 — Tools & Technologies */}
                  <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                    <motion.div
                      custom={3}
                      variants={modalSectionVariant}
                      initial="hidden"
                      animate="visible"
                      className="rounded-2xl border border-white/12 bg-[#0E1424]/90 p-6"
                    >
                      <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00D4FF]">
                        <Database className="h-4 w-4" />
                        03 — Dataset Information
                      </h4>
                      <p className="mt-3 rounded-lg border border-white/10 bg-[#070912]/75 px-3 py-2 font-mono text-xs leading-relaxed text-[#CBD5E1]">
                        {project.modal.datasetAttribution}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                        {project.modal.datasetDescription}
                      </p>
                    </motion.div>

                    <motion.div
                      custom={4}
                      variants={modalSectionVariant}
                      initial="hidden"
                      animate="visible"
                      className="rounded-2xl border border-white/12 bg-[#0E1424]/90 p-6"
                    >
                      <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C4B5FD]">
                        <Wrench className="h-4 w-4" />
                        04 — Tools &amp; Technologies
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                        {project.projectType} workflow built with industry-standard querying, cleaning, and BI visualization tooling:
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-xl border border-white/15 bg-[#070912] px-3 py-1.5 font-mono text-xs text-[#F8FAFC]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* 05 — Data Cleaning & 06 — Analysis Methodology */}
                  <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                    <motion.div
                      custom={5}
                      variants={modalSectionVariant}
                      initial="hidden"
                      animate="visible"
                      className="rounded-2xl border border-white/12 bg-[#0E1424]/90 p-6"
                    >
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00D4FF]">
                        05 — Data Cleaning
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                        {project.modal.dataCleaning}
                      </p>
                    </motion.div>

                    <motion.div
                      custom={6}
                      variants={modalSectionVariant}
                      initial="hidden"
                      animate="visible"
                      className="rounded-2xl border border-white/12 bg-[#0E1424]/90 p-6"
                    >
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C4B5FD]">
                        06 — Analysis Methodology
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                        {project.modal.methodology}
                      </p>
                    </motion.div>
                  </div>

                  {/* 07 — Syntax-Highlighted SQL / Python / DAX Code Snippet */}
                  <motion.div
                    custom={7}
                    variants={modalSectionVariant}
                    initial="hidden"
                    animate="visible"
                    className="mt-5 rounded-2xl border border-white/12 bg-[#0E1424]/90 p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00D4FF]">
                        <Code2 className="h-4 w-4" />
                        07 — SQL / Python / DAX Code Snippets
                      </h4>
                    </div>

                    <div className="mt-4 overflow-hidden rounded-2xl border border-white/12 bg-[#06080F]">
                      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
                        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                          <span className="rounded-md border border-[#00D4FF]/35 bg-[#00D4FF]/10 px-2 py-0.5 text-[#00D4FF]">
                            {project.modal.codeSnippet.language}
                          </span>
                          <span className="text-[#CBD5E1]">
                            {project.modal.codeSnippet.title}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyCodeSnippet(project.modal.codeSnippet.code)}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/12 bg-[#0E1424] px-2.5 py-1 font-mono text-xs text-[#CBD5E1] transition-colors hover:border-[#00D4FF]/50 hover:text-white"
                        >
                          {copiedCode ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span className="text-emerald-300">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Code</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
                        <code>
                          {project.modal.codeSnippet.code.split("\n").map((line, idx) => (
                            <div key={idx} className="table-row">
                              <span className="table-cell select-none pr-4 text-right text-[#475569]">
                                {idx + 1}
                              </span>
                              <span className="table-cell whitespace-pre">
                                {highlightCodeLine(line)}
                              </span>
                            </div>
                          ))}
                        </code>
                      </pre>
                    </div>
                  </motion.div>

                  {/* 08 — Dashboard Visualizations (Full-Width Visual Summary) */}
                  <motion.div
                    custom={8}
                    variants={modalSectionVariant}
                    initial="hidden"
                    animate="visible"
                    className="mt-5 rounded-2xl border border-white/12 bg-[#0E1424]/90 p-6"
                  >
                    <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C4B5FD]">
                      <LayoutDashboard className="h-4 w-4" />
                      08 — Dashboard Visualizations
                    </h4>
                    <div className="mt-4 grid grid-cols-1 gap-4">
                      {project.modal.screenshots.map((shot) => (
                        <figure
                          key={shot.title}
                          className="overflow-hidden rounded-2xl border border-white/10 bg-[#070912]"
                        >
                          <div className="aspect-[16/9] w-full overflow-hidden bg-[#070912]">
                            <img
                              src={project.realScreenshotImage ?? shot.image}
                              alt={shot.title}
                              loading="lazy"
                              className={`h-full w-full ${
                                project.realScreenshotImage ? "object-contain p-1.5" : "object-cover"
                              }`}
                            />
                          </div>
                          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-xs">
                            <span className="font-semibold text-[#F8FAFC]">
                              {shot.title}
                            </span>
                            <span className="text-[#CBD5E1]">{shot.caption}</span>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </motion.div>

                  {/* 09 — Key Findings & 10 — Business Recommendations */}
                  <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                    <motion.div
                      custom={9}
                      variants={modalSectionVariant}
                      initial="hidden"
                      animate="visible"
                      className="rounded-2xl border border-white/12 bg-[#0E1424]/90 p-6"
                    >
                      <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                        <CheckCircle2 className="h-4 w-4" />
                        09 — Key Findings
                      </h4>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                        {project.modal.keyFindings.map((finding) => (
                          <li key={finding} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                            <span>{finding}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>

                    <motion.div
                      custom={10}
                      variants={modalSectionVariant}
                      initial="hidden"
                      animate="visible"
                      className="rounded-2xl border border-white/12 bg-[#0E1424]/90 p-6"
                    >
                      <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C4B5FD]">
                        <TrendingUp className="h-4 w-4" />
                        10 — Business Recommendations
                      </h4>
                      <p className="mt-3 rounded-xl border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 p-3.5 text-sm font-medium leading-relaxed text-white">
                        {project.modal.businessImpact}
                      </p>
                      <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                        {project.modal.recommendations.map((rec) => (
                          <li key={rec} className="flex items-start gap-2.5">
                            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#C4B5FD]" />
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Bottom Navigation & Repository Link */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                    <div className="flex flex-wrap items-center gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6] px-5 py-2.5 text-sm font-bold text-[#070910]"
                        >
                          <GithubIcon className="h-4 w-4" />
                          <span>View SQL / Code on GitHub</span>
                        </a>
                      )}
                      {project.pbitDownloadUrl && (
                        <a
                          href={project.pbitDownloadUrl}
                          download
                          className="inline-flex items-center gap-2 rounded-xl border border-[#00D4FF]/45 bg-[#00D4FF]/10 px-4 py-2.5 font-mono text-xs font-semibold text-[#00D4FF] transition-colors hover:bg-[#00D4FF] hover:text-[#070910]"
                        >
                          <Download className="h-4 w-4" />
                          <span>{project.pbitLabel ?? "Download Power BI (.pbit)"}</span>
                        </a>
                      )}
                      {project.powerBiEmbedUrl && (
                        <a
                          href={project.powerBiEmbedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-[#00D4FF]/45 bg-[#00D4FF]/10 px-4 py-2.5 font-mono text-xs font-semibold text-[#00D4FF] transition-colors hover:bg-[#00D4FF] hover:text-[#070910]"
                        >
                          <Code2 className="h-4 w-4" />
                          <span>Browse All 13 SQL Files on GitHub</span>
                        </a>
                      )}
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => navigateProject(-1)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#0E1424] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#00D4FF]/60"
                      >
                        <ArrowLeft className="h-4 w-4 text-[#00D4FF]" />
                        <span>Previous</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateProject(1)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#0E1424] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#8B5CF6]/60"
                      >
                        <span>Next</span>
                        <ArrowRight className="h-4 w-4 text-[#C4B5FD]" />
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0E1424] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#00D4FF]/60"
                      >
                        <span>Back to Projects</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
