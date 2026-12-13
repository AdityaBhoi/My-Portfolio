import { useReducedMotion } from "framer-motion";
import { Lock } from "lucide-react";
import { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ProjectCaseStudy, ProjectDashboardTheme } from "../data/portfolioData";
import { ProjectMetrics } from "./ProjectMetrics";

interface DashboardPreviewProps {
  project: ProjectCaseStudy;
  mode?: "card" | "modal";
  isHovered?: boolean;
}

const THEME_PALETTES: Record<
  ProjectDashboardTheme,
  {
    bgClass: string;
    primary: string;
    secondary: string;
    tertiary: string;
    badgeBorder: string;
    badgeText: string;
    tabActive: string;
  }
> = {
  sales: {
    bgClass: "bg-gradient-to-br from-[#071126] via-[#0B152C] to-[#070912]",
    primary: "#00D4FF",
    secondary: "#38BDF8",
    tertiary: "#8B5CF6",
    badgeBorder: "border-[#00D4FF]/35 bg-[#00D4FF]/10",
    badgeText: "text-[#00D4FF]",
    tabActive: "bg-[#00D4FF]/20 text-[#00D4FF] border-[#00D4FF]/50",
  },
  churn: {
    bgClass: "bg-gradient-to-br from-[#120A24] via-[#170F33] to-[#0A0817]",
    primary: "#8B5CF6",
    secondary: "#C4B5FD",
    tertiary: "#00D4FF",
    badgeBorder: "border-[#8B5CF6]/40 bg-[#8B5CF6]/15",
    badgeText: "text-[#C4B5FD]",
    tabActive: "bg-[#8B5CF6]/25 text-[#E9D5FF] border-[#8B5CF6]/55",
  },
  ecommerce: {
    bgClass: "bg-gradient-to-br from-[#051817] via-[#082221] to-[#070B12]",
    primary: "#10B981",
    secondary: "#14B8A6",
    tertiary: "#00D4FF",
    badgeBorder: "border-emerald-400/35 bg-emerald-400/10",
    badgeText: "text-emerald-300",
    tabActive: "bg-emerald-400/20 text-emerald-300 border-emerald-400/50",
  },
};

const PIZZA_DATA = {
  all: {
    line: [
      { m: "9AM", v: 620 },
      { m: "11AM", v: 1480 },
      { m: "1PM", v: 2455 },
      { m: "3PM", v: 1620 },
      { m: "6PM", v: 2210 },
      { m: "9PM", v: 1740 },
    ],
    bars: [
      { name: "L", v: 18526 },
      { name: "M", v: 15385 },
      { name: "S", v: 14137 },
      { name: "XL", v: 544 },
    ],
    donut: [
      { name: "Classic", v: 26.91 },
      { name: "Supreme", v: 25.46 },
      { name: "Chicken", v: 23.96 },
      { name: "Veggie", v: 23.68 },
    ],
  },
  peak: {
    line: [
      { m: "11AM", v: 1480 },
      { m: "12PM", v: 2140 },
      { m: "1PM", v: 2455 },
      { m: "5PM", v: 1790 },
      { m: "6PM", v: 2210 },
      { m: "7PM", v: 2080 },
    ],
    bars: [
      { name: "1PM", v: 2455 },
      { name: "6PM", v: 2210 },
      { name: "12PM", v: 2140 },
      { name: "7PM", v: 2080 },
    ],
    donut: [
      { name: "Lunch", v: 52 },
      { name: "Dinner", v: 48 },
    ],
  },
};

const CUSTOMER_DATA = {
  categories: {
    line: [
      { m: "18-24", v: 94 },
      { m: "25-34", v: 82 },
      { m: "35-44", v: 68 },
      { m: "45-54", v: 60 },
      { m: "55+", v: 54 },
    ],
    bars: [
      { name: "Cloth", v: 104 },
      { name: "Acc", v: 74 },
      { name: "Foot", v: 36 },
      { name: "Out", v: 19 },
    ],
    donut: [
      { name: "Clothing", v: 44.7 },
      { name: "Accessories", v: 31.8 },
      { name: "Footwear", v: 15.5 },
      { name: "Outerwear", v: 8.0 },
    ],
  },
  cohorts: {
    line: [
      { m: "Young", v: 102 },
      { m: "Mid", v: 59 },
      { m: "Adult", v: 42 },
      { m: "Senior", v: 30 },
    ],
    bars: [
      { name: "Young", v: 102 },
      { name: "Mid", v: 59 },
      { name: "Adult", v: 42 },
      { name: "Senior", v: 30 },
    ],
    donut: [
      { name: "Young Adults", v: 44 },
      { name: "Other Ages", v: 56 },
    ],
  },
};

const ECOM_DATA = {
  trends: {
    line: [
      { m: "Jan", v: 9.8 },
      { m: "Mar", v: 7.9 },
      { m: "May", v: -3.2 },
      { m: "Jul", v: -1.8 },
      { m: "Oct", v: 3.1 },
      { m: "Nov", v: 10.6 },
    ],
    bars: [
      { name: "MH", v: 98 },
      { name: "MP", v: 86 },
      { name: "UP", v: 38 },
      { name: "DL", v: 24 },
    ],
    donut: [
      { name: "Clothing", v: 63 },
      { name: "Electronics", v: 21 },
      { name: "Furniture", v: 17 },
    ],
  },
  regions: {
    line: [
      { m: "Q1", v: 24 },
      { m: "Q2", v: 4 },
      { m: "Q3", v: 2 },
      { m: "Q4", v: 12 },
    ],
    bars: [
      { name: "COD", v: 44 },
      { name: "UPI", v: 21 },
      { name: "Debit", v: 13 },
      { name: "Card", v: 12 },
    ],
    donut: [
      { name: "COD", v: 44 },
      { name: "UPI", v: 21 },
      { name: "Cards/EMI", v: 35 },
    ],
  },
};

function MiniTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { name?: string; value?: number }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-white/15 bg-[#070910]/95 px-2.5 py-1.5 font-mono text-xs text-white shadow-xl">
      {label && <div className="text-[#B8C5D6]">{label}</div>}
      {payload.map((p, i) => (
        <div key={i}>
          {p.name}: <span className="font-semibold">{p.value}</span>
        </div>
      ))}
    </div>
  );
}

export function DashboardPreview({
  project,
  mode = "card",
  isHovered = false,
}: DashboardPreviewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState<"primary" | "secondary">("primary");
  const palette = THEME_PALETTES[project.theme];
  const isModal = mode === "modal";

  const chartHeight = isModal ? "h-48 sm:h-52" : "h-28";
  const miniHeight = isModal ? "h-44 sm:h-48" : "h-28";

  const filterLabels = project.realScreenshotImage
    ? ["Power BI Report", "Preview Charts"]
    : project.theme === "sales"
    ? ["All Hours", "Peak Rush"]
    : project.theme === "churn"
    ? ["Category Mix", "Age Cohorts"]
    : ["Profit Trends", "Payment Split"];

  const sliceData =
    project.theme === "sales"
      ? viewMode === "primary"
        ? PIZZA_DATA.all
        : PIZZA_DATA.peak
      : project.theme === "churn"
      ? viewMode === "primary"
        ? CUSTOMER_DATA.categories
        : CUSTOMER_DATA.cohorts
      : viewMode === "primary"
      ? ECOM_DATA.trends
      : ECOM_DATA.regions;

  const chartTitles =
    project.theme === "sales"
      ? [
          viewMode === "primary" ? "Hourly Orders" : "Peak Surge",
          viewMode === "primary" ? "Pizzas by Size" : "Top Hours",
          "Categories",
        ]
      : project.theme === "churn"
      ? [
          viewMode === "primary" ? "Age Spend" : "Cohorts",
          viewMode === "primary" ? "Categories" : "Spend",
          "Segments",
        ]
      : [
          viewMode === "primary" ? "Profit Trend" : "Quarter Trend",
          "Regions",
          "Margins",
        ];

  const areaSeriesName = project.theme === "sales" ? "Orders" : chartTitles[0];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/12 shadow-2xl ${palette.bgClass}`}
    >
      {/* Realistic Browser-Window Top Chrome + Internal Preview Filter */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#070910]/90 px-3 py-2 sm:px-3.5 sm:py-2.5">
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>

        <div className="hidden min-w-0 items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-xs text-[#CBD5E1] sm:flex">
          <Lock className="h-3 w-3 shrink-0" style={{ color: palette.primary }} />
          <span className="truncate">{project.domainUrl}</span>
        </div>

        {/* Interactive Chart Filter inside Preview Frame */}
        <div
          onClick={(e) => e.stopPropagation()}
          role="group"
          aria-label={`Filter preview chart for ${project.title}`}
          className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#070912]/90 p-0.5"
        >
          {filterLabels.map((lbl, idx) => {
            const active =
              (idx === 0 && viewMode === "primary") ||
              (idx === 1 && viewMode === "secondary");
            return (
              <button
                key={lbl}
                type="button"
                onClick={() => setViewMode(idx === 0 ? "primary" : "secondary")}
                className={`whitespace-nowrap rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium transition-colors ${
                  active
                    ? palette.tabActive
                    : "border-transparent text-[#CBD5E1] hover:text-white"
                }`}
              >
                {lbl}
              </button>
            );
          })}
        </div>
      </div>

      {/* Real Power BI Screenshot by default when available; toggleable to interactive React charts */}
      {project.realScreenshotImage && viewMode === "primary" ? (
        <div className="relative overflow-hidden bg-[#070912]">
          <img
            src={project.realScreenshotImage}
            alt={`${project.title} actual Power BI report screenshot`}
            loading="lazy"
            className="aspect-[16/10] w-full bg-[#070912] object-contain p-1 transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#070910]/90 px-3.5 py-2 font-mono text-[11px] text-[#CBD5E1]">
            <span>Actual Power BI Report Screenshot</span>
            <span style={{ color: palette.primary }}>Static Export (.pbit)</span>
          </div>
        </div>
      ) : (
        <div className={isModal ? "p-5 sm:p-6" : "p-3.5 sm:p-4"}>
          {/* Reusable Animated KPI Widgets */}
          <ProjectMetrics
            kpis={project.previewKpis}
            accent={project.accent}
            isHovered={isHovered}
            compact={!isModal}
          />

          {/* Interactive Recharts Grid */}
          <div className="mt-3 grid grid-cols-12 gap-2.5">
            <div className="col-span-12 rounded-xl border border-white/8 bg-[#070910]/65 p-2.5 sm:col-span-6">
              <div className="mb-1 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#B8C5D6]">
                  {chartTitles[0]}
                </span>
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: palette.primary }}
                />
              </div>
              <div className={chartHeight}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sliceData.line}>
                    <defs>
                      <linearGradient id={`grad-${project.id}-${mode}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={palette.primary} stopOpacity={0.4} />
                        <stop offset="100%" stopColor={palette.primary} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    {isModal && (
                      <>
                        <XAxis dataKey="m" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                        <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} width={36} />
                      </>
                    )}
                    <Tooltip content={<MiniTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="v"
                      name={areaSeriesName}
                      stroke={palette.primary}
                      strokeWidth={2}
                      fill={`url(#grad-${project.id}-${mode})`}
                      isAnimationActive={!prefersReducedMotion}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="col-span-7 rounded-xl border border-white/8 bg-[#070910]/65 p-2.5 sm:col-span-3">
              <div className="mb-1 truncate font-mono text-[10px] uppercase tracking-wider text-[#B8C5D6]">
                {chartTitles[1]}
              </div>
              <div className={miniHeight}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sliceData.bars} barSize={isModal ? 22 : 12}>
                    {isModal && (
                      <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                    )}
                    <Tooltip content={<MiniTooltip />} />
                    <Bar
                      dataKey="v"
                      name={chartTitles[1]}
                      radius={[4, 4, 0, 0]}
                      isAnimationActive={!prefersReducedMotion}
                    >
                      {sliceData.bars.map((_, idx) => (
                        <Cell
                          key={idx}
                          fill={idx % 2 === 0 ? palette.primary : palette.secondary}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="col-span-5 rounded-xl border border-white/8 bg-[#070910]/65 p-2.5 sm:col-span-3">
              <div className="mb-1 truncate font-mono text-[10px] uppercase tracking-wider text-[#B8C5D6]">
                {chartTitles[2]}
              </div>
              <div className={miniHeight}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Tooltip content={<MiniTooltip />} />
                    <Pie
                      data={sliceData.donut}
                      dataKey="v"
                      nameKey="name"
                      innerRadius={isModal ? 32 : 19}
                      outerRadius={isModal ? 50 : 31}
                      paddingAngle={4}
                      isAnimationActive={!prefersReducedMotion}
                    >
                      {sliceData.donut.map((_, idx) => {
                        const colors = [palette.primary, palette.secondary, palette.tertiary, "#94A3B8"];
                        return <Cell key={idx} fill={colors[idx % colors.length]} stroke="none" />;
                      })}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#CBD5E1]">
            <span>Interactive React Preview (Not Live Power BI)</span>
            <span style={{ color: palette.primary }}>Simulated Chart UI</span>
          </div>
        </div>
      )}
    </div>
  );
}
