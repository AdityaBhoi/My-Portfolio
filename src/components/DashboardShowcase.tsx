import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Award,
  CheckCircle2,
  Clock,
  Database,
  DollarSign,
  Maximize2,
  ShoppingCart,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PORTFOLIO_DATA, type ProjectDatasetId } from "../data/portfolioData";
import { SpotlightCard } from "./SpotlightCard";

interface TooltipPayloadItem {
  name?: string;
  value?: number;
  color?: string;
}

function CustomChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-xl border border-white/15 bg-[#070912]/95 px-3.5 py-2.5 text-xs shadow-2xl backdrop-blur-md">
      {label && <p className="mb-1.5 font-mono text-xs text-[#CBD5E1]">{label}</p>}
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center gap-2 py-0.5">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: entry.color || "#00D4FF" }}
          />
          <span className="capitalize text-[#B8C5D6]">{entry.name}:</span>
          <span className="font-mono font-semibold text-white">
            {typeof entry.value === "number"
              ? entry.value.toLocaleString()
              : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

const KPI_ICONS = [DollarSign, ShoppingCart, Clock, Award];

const HIGHLIGHT_TONE = {
  cyan: "border-[#00D4FF]/25 bg-[#00D4FF]/[0.06] text-[#00D4FF]",
  purple: "border-[#8B5CF6]/25 bg-[#8B5CF6]/[0.08] text-[#C4B5FD]",
  sky: "border-sky-400/25 bg-sky-400/[0.06] text-sky-300",
};

type ExpandedChartKind = "trend" | "bars" | "donut" | null;

export function DashboardShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const [datasetId, setDatasetId] = useState<ProjectDatasetId>(
    PORTFOLIO_DATA.dashboardShowcase.defaultDataset
  );
  const [expandedChart, setExpandedChart] = useState<ExpandedChartKind>(null);

  useEffect(() => {
    if (!expandedChart) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpandedChart(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expandedChart]);

  const snapshot = PORTFOLIO_DATA.dashboardShowcase.datasets[datasetId];
  const datasetTabs = Object.values(PORTFOLIO_DATA.dashboardShowcase.datasets);

  const kpiAccents = [
    "text-[#00D4FF] border-[#00D4FF]/35 bg-[#00D4FF]/10",
    "text-[#C4B5FD] border-[#8B5CF6]/35 bg-[#8B5CF6]/10",
    "text-emerald-300 border-emerald-400/35 bg-emerald-400/10",
    "text-sky-300 border-sky-400/35 bg-sky-400/10",
  ];

  return (
    <section
      id="dashboard"
      className="relative scroll-mt-24 overflow-hidden bg-[#070912] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      <div className="pointer-events-none absolute right-1/4 top-1/4 h-96 w-96 rounded-full bg-[#00D4FF]/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/35 bg-[#00D4FF]/10 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.14em] text-[#00D4FF]">
              <Activity className="h-3.5 w-3.5" />
              {PORTFOLIO_DATA.dashboardShowcase.badge}
            </span>
            <h2 className="mt-4 font-display text-[clamp(1.75rem,4.4vw,3.1rem)] font-bold leading-[1.1] tracking-tight text-white">
              {PORTFOLIO_DATA.dashboardShowcase.heading}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Switch between resume project datasets"
            className="flex shrink-0 flex-wrap gap-1.5 rounded-2xl border border-white/12 bg-[#0E1424] p-1.5 sm:flex-nowrap"
          >
            {datasetTabs.map((item) => {
              const active = datasetId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDatasetId(item.id)}
                  className={`relative whitespace-nowrap rounded-xl px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                    active ? "text-[#070912]" : "text-[#CBD5E1] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="dashboardDatasetPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="max-w-2xl text-sm leading-relaxed text-[#CBD5E1]">
            {PORTFOLIO_DATA.dashboardShowcase.subtitle}
          </p>
          <span className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#0E1424] px-3 py-1.5 font-mono text-xs text-[#C4B5FD]">
            <Database className="h-3.5 w-3.5 text-[#00D4FF]" />
            {snapshot.datasetTag}
          </span>
        </div>

        {/* Project KPI Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {snapshot.kpis.map((kpi, idx) => {
            const Icon = KPI_ICONS[idx % KPI_ICONS.length];
            return (
              <SpotlightCard
                key={kpi.label}
                className="rounded-2xl border border-white/12 bg-[#0E1424] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
              >
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#B8C5D6]">
                      {kpi.label}
                    </p>
                    <p className="mt-2 font-display text-2xl font-bold tabular-nums text-white sm:text-3xl">
                      {kpi.value}
                    </p>
                  </div>
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${kpiAccents[idx]}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="relative z-10 mt-3 font-mono text-xs text-[#CBD5E1]">
                  {kpi.detail}
                </p>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Row 1: Primary Curve + Category / Size Bars */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="glass-card rounded-3xl p-6 lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {snapshot.primaryTrendTitle}
                </h3>
                <p className="font-mono text-xs text-[#B8C5D6]">
                  {snapshot.primaryTrendSubtitle}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-lg border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-2.5 py-1 font-mono text-xs text-[#00D4FF]">
                  {datasetId === "pizza-sales" ? "Orders / Hour" : "Cohort Spend ($)"}
                </span>
                <button
                  type="button"
                  onClick={() => setExpandedChart("trend")}
                  aria-label={`Enlarge ${snapshot.primaryTrendTitle}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#070912]/80 text-[#CBD5E1] transition-colors hover:border-[#00D4FF]/50 hover:text-white"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={snapshot.primaryTrend}
                  margin={{ top: 14, right: 12, left: 6, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="projAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00D4FF" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#00D4FF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis
                    dataKey="bucket"
                    stroke="#B8C5D6"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    width={52}
                    stroke="#B8C5D6"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) =>
                      datasetId === "pizza-sales"
                        ? `${Number(v).toLocaleString()}`
                        : `$${Math.round(Number(v) / 1000)}k`
                    }
                  />
                  <Tooltip content={<CustomChartTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="ordersOrSpend"
                    name={datasetId === "pizza-sales" ? "Orders" : "Revenue ($)"}
                    stroke="#00D4FF"
                    strokeWidth={2.5}
                    fill="url(#projAreaGrad)"
                    isAnimationActive={!prefersReducedMotion}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 lg:col-span-5">
            <div className="mb-5 flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {snapshot.secondaryBarTitle}
                </h3>
                <p className="font-mono text-xs text-[#B8C5D6]">
                  {snapshot.secondaryBarSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExpandedChart("bars")}
                aria-label={`Enlarge ${snapshot.secondaryBarTitle}`}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-[#070912]/80 text-[#CBD5E1] transition-colors hover:border-[#00D4FF]/50 hover:text-white"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={snapshot.secondaryBars}
                  barSize={32}
                  margin={{ top: 22, right: 10, left: 6, bottom: 0 }}
                >
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis
                    dataKey="name"
                    stroke="#B8C5D6"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    width={52}
                    stroke="#B8C5D6"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) =>
                      datasetId === "pizza-sales"
                        ? `${(Number(v) / 1000).toFixed(0)}k`
                        : `$${Math.round(Number(v) / 1000)}k`
                    }
                  />
                  <Tooltip content={<CustomChartTooltip />} />
                  <Bar
                    dataKey="value"
                    name={datasetId === "pizza-sales" ? "Pizzas Ordered" : "Revenue ($)"}
                    radius={[8, 8, 0, 0]}
                    isAnimationActive={!prefersReducedMotion}
                  >
                    {snapshot.secondaryBars.map((_, idx) => (
                      <Cell
                        key={idx}
                        fill={idx === 0 ? "#00D4FF" : idx % 2 === 1 ? "#8B5CF6" : "#38BDF8"}
                      />
                    ))}
                    <LabelList
                      dataKey="value"
                      position="top"
                      fill="#E2E8F0"
                      fontSize={11}
                      formatter={(val) =>
                        typeof val === "number"
                          ? datasetId === "pizza-sales"
                            ? val.toLocaleString()
                            : `$${Math.round(val / 1000)}k`
                          : ""
                      }
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Row 2: Category Donut + Key Findings */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="glass-card rounded-3xl p-6 lg:col-span-6">
            <div className="mb-4 flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {snapshot.donutTitle}
                </h3>
                <p className="font-mono text-xs text-[#B8C5D6]">
                  {snapshot.donutSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExpandedChart("donut")}
                aria-label={`Enlarge ${snapshot.donutTitle}`}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-[#070912]/80 text-[#CBD5E1] transition-colors hover:border-[#00D4FF]/50 hover:text-white"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Tooltip content={<CustomChartTooltip />} />
                    <Pie
                      data={snapshot.categoryMix}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={54}
                      outerRadius={80}
                      paddingAngle={4}
                      isAnimationActive={!prefersReducedMotion}
                    >
                      {snapshot.categoryMix.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} stroke="none" />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-3">
                {snapshot.categoryMix.map((cat) => (
                  <div
                    key={cat.name}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#070912]/80 px-3.5 py-2.5 text-xs"
                  >
                    <span className="flex items-center gap-2 font-medium text-white">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                      {cat.name}
                    </span>
                    <span className="font-mono font-semibold text-[#CBD5E1]">
                      {cat.value}
                      {cat.unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-6">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                {snapshot.segmentTitle}
              </h3>
              <p className="font-mono text-xs text-[#B8C5D6]">
                {snapshot.segmentSubtitle}
              </p>
            </div>

            <div className="my-5 space-y-3">
              {snapshot.highlights.map((hl) => (
                <div
                  key={hl.label}
                  className={`rounded-2xl border p-4 ${HIGHLIGHT_TONE[hl.tone]}`}
                >
                  <p className="font-mono text-xs uppercase tracking-wider">
                    {hl.label}
                  </p>
                  <p className="mt-1 flex items-start gap-2 text-sm font-medium text-white">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                    <span>{hl.value}</span>
                  </p>
                </div>
              ))}
            </div>

            <p className="rounded-xl border border-white/10 bg-[#070912]/75 px-3.5 py-2.5 font-mono text-xs leading-relaxed text-[#CBD5E1]">
              {snapshot.note}
            </p>
          </div>
        </div>
      </div>

      {/* Larger Interactive Chart Lightbox */}
      <AnimatePresence>
        {expandedChart && (
          <motion.div
            key="dashboard-zoom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Expanded dashboard visualization"
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setExpandedChart(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-3xl border border-white/15 bg-[#0C1222] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#00D4FF]">
                    {snapshot.label} &mdash; Expanded View
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                    {expandedChart === "trend"
                      ? snapshot.primaryTrendTitle
                      : expandedChart === "bars"
                      ? snapshot.secondaryBarTitle
                      : snapshot.donutTitle}
                  </h3>
                  <p className="font-mono text-xs text-[#CBD5E1]">
                    {expandedChart === "trend"
                      ? snapshot.primaryTrendSubtitle
                      : expandedChart === "bars"
                      ? snapshot.secondaryBarSubtitle
                      : snapshot.donutSubtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setExpandedChart(null)}
                  aria-label="Close enlarged dashboard view"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#070912] text-[#CBD5E1] transition-colors hover:border-[#00D4FF]/60 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 h-80 w-full sm:h-96">
                <ResponsiveContainer width="100%" height="100%">
                  {expandedChart === "trend" ? (
                    <AreaChart data={snapshot.primaryTrend} margin={{ top: 18, right: 16, left: 10, bottom: 4 }}>
                      <defs>
                        <linearGradient id="projZoomGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#00D4FF" stopOpacity={0.38} />
                          <stop offset="100%" stopColor="#00D4FF" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                      <XAxis dataKey="bucket" stroke="#B8C5D6" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis
                        width={56}
                        stroke="#B8C5D6"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(v) =>
                          datasetId === "pizza-sales"
                            ? `${Number(v).toLocaleString()}`
                            : `$${Math.round(Number(v) / 1000)}k`
                        }
                      />
                      <Tooltip content={<CustomChartTooltip />} />
                      <Area
                        type="monotone"
                        dataKey="ordersOrSpend"
                        name={datasetId === "pizza-sales" ? "Orders" : "Revenue ($)"}
                        stroke="#00D4FF"
                        strokeWidth={3}
                        fill="url(#projZoomGrad)"
                      />
                    </AreaChart>
                  ) : expandedChart === "bars" ? (
                    <BarChart data={snapshot.secondaryBars} barSize={44} margin={{ top: 24, right: 16, left: 10, bottom: 4 }}>
                      <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                      <XAxis dataKey="name" stroke="#B8C5D6" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis
                        width={56}
                        stroke="#B8C5D6"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(v) =>
                          datasetId === "pizza-sales"
                            ? `${(Number(v) / 1000).toFixed(0)}k`
                            : `$${Math.round(Number(v) / 1000)}k`
                        }
                      />
                      <Tooltip content={<CustomChartTooltip />} />
                      <Bar dataKey="value" name={datasetId === "pizza-sales" ? "Pizzas Ordered" : "Revenue ($)"} radius={[10, 10, 0, 0]}>
                        {snapshot.secondaryBars.map((_, idx) => (
                          <Cell key={idx} fill={idx === 0 ? "#00D4FF" : idx % 2 === 1 ? "#8B5CF6" : "#38BDF8"} />
                        ))}
                        <LabelList
                          dataKey="value"
                          position="top"
                          fill="#F8FAFC"
                          fontSize={12}
                          formatter={(val) =>
                            typeof val === "number"
                              ? datasetId === "pizza-sales"
                                ? val.toLocaleString()
                                : `$${Math.round(val / 1000)}k`
                              : ""
                          }
                        />
                      </Bar>
                    </BarChart>
                  ) : (
                    <PieChart>
                      <Tooltip content={<CustomChartTooltip />} />
                      <Pie
                        data={snapshot.categoryMix}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={80}
                        outerRadius={128}
                        paddingAngle={4}
                      >
                        {snapshot.categoryMix.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} stroke="none" />
                        ))}
                      </Pie>
                    </PieChart>
                  )}
                </ResponsiveContainer>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
