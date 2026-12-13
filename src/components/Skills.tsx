import { motion } from "framer-motion";
import {
  Activity,
  BarChart3,
  Cpu,
  Database,
  Filter,
  HardDrive,
  Layers,
  LineChart,
  PieChart,
  Presentation,
  Search,
  Server,
  ShieldCheck,
  Sigma,
  Sparkles,
  Table2,
  Target,
  TrendingUp,
} from "lucide-react";
import { type ComponentType } from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import {
  ExcelIcon,
  GithubIcon,
  JupyterIcon,
  PowerBiIcon,
  PythonIcon,
} from "./BrandIcons";

const SKILL_NAME_ICONS: Record<
  string,
  { Icon: ComponentType<{ className?: string }>; color: string }
> = {
  Python: { Icon: PythonIcon, color: "text-[#38BDF8]" },
  SQL: { Icon: Database, color: "text-[#00D4FF]" },
  "Power BI": { Icon: PowerBiIcon, color: "text-amber-400" },
  "Advanced Excel": { Icon: ExcelIcon, color: "text-emerald-400" },
  "Pandas & NumPy": { Icon: Layers, color: "text-[#A78BFA]" },
  "Matplotlib & Seaborn": { Icon: LineChart, color: "text-sky-400" },
  "DAX & Power Query": { Icon: TrendingUp, color: "text-amber-300" },
  MySQL: { Icon: Server, color: "text-[#00D4FF]" },
  "EDA & Data Cleaning": { Icon: Filter, color: "text-emerald-400" },
  "Jupyter & VS Code": { Icon: JupyterIcon, color: "text-orange-400" },
  "Git & GitHub": { Icon: GithubIcon, color: "text-white" },
  Statistics: { Icon: Sigma, color: "text-[#00D4FF]" },
};

const FALLBACK_ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  code: PythonIcon,
  database: Database,
  sigma: Sigma,
  barchart: PowerBiIcon,
  piechart: PieChart,
  table: Table2,
  layers: Layers,
  cpu: Cpu,
  linechart: LineChart,
  activity: Activity,
  sparkles: Sparkles,
  server: Server,
  harddrive: HardDrive,
  shield: ShieldCheck,
  filter: Filter,
  search: Search,
  gitbranch: GithubIcon,
  target: Target,
  trending: TrendingUp,
  presentation: Presentation,
};

export function Skills() {
  const allSkills = PORTFOLIO_DATA.skills.groups.flatMap((group) =>
    group.items.map((item) => ({
      ...item,
      groupTitle: group.title,
    }))
  );

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 overflow-hidden bg-[#070912] py-12 sm:py-16"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#00D4FF]/8 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#00D4FF]">
            02 &mdash; Technical Expertise
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Technical <span className="gradient-text-analytics">Skills</span>
          </h2>
        </motion.div>

        {/* Focused 12-Card 4x3 Glassmorphism Icon Grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
          {allSkills.map((skill, idx) => {
            const entry = SKILL_NAME_ICONS[skill.name];
            const Icon = entry?.Icon ?? FALLBACK_ICON_MAP[skill.iconKey] ?? BarChart3;
            const colorClass = entry?.color ?? "text-[#00D4FF]";

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.24) }}
                whileHover={{ y: -5 }}
                title={`${skill.name} — ${skill.focus}`}
                className="group flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-7 text-center backdrop-blur-xl transition-all duration-300 hover:border-[#00D4FF]/45 hover:bg-white/[0.07] hover:shadow-[0_14px_38px_-12px_rgba(0,212,255,0.28)] sm:px-6 sm:py-8"
              >
                <div
                  className={`mb-3.5 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 ${colorClass}`}
                >
                  <Icon className="h-10 w-10 sm:h-11 sm:w-11" />
                </div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white/90 sm:text-sm">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
