import { motion } from "framer-motion";
import type { ProjectFilterCategory } from "../data/portfolioData";

interface ProjectFiltersProps {
  filters: ProjectFilterCategory[];
  activeFilter: ProjectFilterCategory;
  onSelect: (filter: ProjectFilterCategory) => void;
}

export function ProjectFilters({
  filters,
  activeFilter,
  onSelect,
}: ProjectFiltersProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects by category"
      className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#101522]/90 p-1.5 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.8)] backdrop-blur-xl"
    >
      {filters.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(filter)}
            className={`relative whitespace-nowrap rounded-xl px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.14em] ${
              isActive
                ? "text-[#070910]"
                : "text-[#CBD5E1] hover:bg-white/[0.04] hover:text-[#F8FAFC]"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="masterProjectFilterIndicator"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6] shadow-[0_0_24px_rgba(0,212,255,0.4)]"
              />
            )}
            <span className="relative z-10">{filter}</span>
          </button>
        );
      })}
    </div>
  );
}
