import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  BarChart2,
  Download,
  PieChart as PieChartIcon,
  Pizza,
  ShoppingCart,
  Terminal,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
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
import { LUXURY_EASE } from "../animations/projectVariants";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { MagneticButton } from "./MagneticButton";

interface HeroTelemetryPreset {
  id: string;
  label: string;
  trendTitle: string;
  trendUnit: string;
  series: { label: string; val: number }[];
  barTitle: string;
  barUnit: string;
  bars: { name: string; value: number }[];
  donutTitle: string;
  donutCenterTop: string;
  donutCenterSub: string;
  donutUnit: string;
  donut: { name: string; value: number; color: string }[];
  footerSummary: string;
}

const TELEMETRY_PRESETS: HeroTelemetryPreset[] = [
  {
    id: "pizza",
    label: "Pizza Sales",
    trendTitle: "Hourly Orders (% of 1 PM Peak • 2-Hr Steps)",
    trendUnit: "% of peak",
    series: [
      { label: "9AM", val: 25 },
      { label: "11AM", val: 60 },
      { label: "1PM", val: 100 },
      { label: "3PM", val: 66 },
      { label: "5PM", val: 76 },
      { label: "7PM", val: 88 },
      { label: "9PM", val: 71 },
    ],
    barTitle: "Revenue by Category (%)",
    barUnit: "%",
    bars: [
      { name: "Classic", value: 26.9 },
      { name: "Supreme", value: 25.5 },
      { name: "Chicken", value: 23.9 },
      { name: "Veggie", value: 23.7 },
    ],
    donutTitle: "Pizzas Sold by Size",
    donutCenterTop: "Size L",
    donutCenterSub: "48.6K",
    donutUnit: "pizzas",
    donut: [
      { name: "Large", value: 18526, color: "#00D4FF" },
      { name: "Medium", value: 15385, color: "#8B5CF6" },
      { name: "Small", value: 14137, color: "#38BDF8" },
      { name: "XL", value: 544, color: "#C4B5FD" },
    ],
    footerSummary: "$817.8K Revenue • 21,350 Orders • 13 Queries",
  },
  {
    id: "customer",
    label: "Customer Behavior",
    trendTitle: "Spend by Age Cohort (% of Top Group)",
    trendUnit: "% of peak",
    series: [
      { label: "18-24", val: 100 },
      { label: "25-34", val: 84 },
      { label: "35-44", val: 62 },
      { label: "45-54", val: 48 },
      { label: "55+", val: 38 },
    ],
    barTitle: "Category Share (% of #1)",
    barUnit: "%",
    bars: [
      { name: "Cloth.", value: 100 },
      { name: "Access.", value: 71 },
      { name: "Footw.", value: 35 },
      { name: "Outer.", value: 18 },
    ],
    donutTitle: "Category Mix (Est. %)",
    donutCenterTop: "$233K",
    donutCenterSub: "Revenue",
    donutUnit: "%",
    donut: [
      { name: "Cloth", value: 45, color: "#00D4FF" },
      { name: "Access.", value: 32, color: "#8B5CF6" },
      { name: "Footw.", value: 15, color: "#38BDF8" },
      { name: "Outer.", value: 8, color: "#C4B5FD" },
    ],
    footerSummary: "$233K Revenue • 3,900+ Records • Avg $59.76 • 3.75★",
  },
  {
    id: "ecom",
    label: "E-Commerce BI",
    trendTitle: "Profit Trend (% of Nov Peak • 2-Mo Steps)",
    trendUnit: "% of peak",
    series: [
      { label: "Jan", val: 92 },
      { label: "Mar", val: 76 },
      { label: "May", val: 28 },
      { label: "Jul", val: 34 },
      { label: "Sep", val: 42 },
      { label: "Nov", val: 100 },
    ],
    barTitle: "Payment Mode Share (%)",
    barUnit: "%",
    bars: [
      { name: "COD", value: 44 },
      { name: "UPI", value: 21 },
      { name: "Debit", value: 13 },
      { name: "Credit", value: 12 },
      { name: "EMI", value: 10 },
    ],
    donutTitle: "Category Qty Share",
    donutCenterTop: "5,615",
    donutCenterSub: "Units",
    donutUnit: "%",
    donut: [
      { name: "Clothing", value: 63, color: "#00D4FF" },
      { name: "Elec.", value: 21, color: "#8B5CF6" },
      { name: "Furn.", value: 17, color: "#10B981" },
    ],
    footerSummary: "438K Sales • 37K Profit • AOV 121K • Top: Maharashtra",
  },
];

const CARD_ACHIEVEMENT_META = [
  {
    metric: "21,350",
    unitAndTool: "orders • SQL",
    title: "Pizza Sales",
    metricColor: "text-[#00D4FF]",
    Icon: Pizza,
    iconWrap: "border-[#00D4FF]/35 bg-[#00D4FF]/12 text-[#00D4FF]",
  },
  {
    metric: "3,900+",
    unitAndTool: "rows • Python",
    title: "Customer BI",
    metricColor: "text-[#C4B5FD]",
    Icon: Users,
    iconWrap: "border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]",
  },
  {
    metric: "438K",
    unitAndTool: "sales • Power BI",
    title: "E-Commerce BI",
    metricColor: "text-emerald-300",
    Icon: ShoppingCart,
    iconWrap: "border-emerald-400/35 bg-emerald-400/12 text-emerald-300",
  },
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [roleIdx, setRoleIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPausing, setIsPausing] = useState(false);
  const [presetIdx, setPresetIdx] = useState(0);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40 });

  const sectionRef = useRef<HTMLElement>(null);

  const roles = PORTFOLIO_DATA.hero.roles;
  const activePreset = TELEMETRY_PRESETS[presetIdx];

  useEffect(() => {
    const currentRole = roles[roleIdx];
    if (prefersReducedMotion) {
      const raf = requestAnimationFrame(() => setTypedText(currentRole));
      return () => cancelAnimationFrame(raf);
    }

    if (isPausing) {
      const pauseTimer = setTimeout(() => {
        setIsPausing(false);
        setIsDeleting(true);
      }, 1400);
      return () => clearTimeout(pauseTimer);
    }

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          const next = currentRole.slice(0, typedText.length + 1);
          setTypedText(next);
          if (next === currentRole) {
            setIsPausing(true);
          }
        } else {
          const next = currentRole.slice(0, typedText.length - 1);
          setTypedText(next);
          if (next === "") {
            setIsDeleting(false);
            setRoleIdx((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 34 : 62
    );

    return () => clearTimeout(timeout);
  }, [isDeleting, isPausing, prefersReducedMotion, roleIdx, roles, typedText]);

  const handlePointerMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const scrollToSection = (e: MouseEvent<HTMLElement>, href: string) => {
    if (!href.startsWith("#")) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setPresetIdx((idx + 1) % TELEMETRY_PRESETS.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPresetIdx(
        (idx - 1 + TELEMETRY_PRESETS.length) % TELEMETRY_PRESETS.length
      );
    }
  };

  const headingWords = PORTFOLIO_DATA.hero.heading.split(" ");

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      className="relative flex scroll-mt-24 flex-col justify-between overflow-hidden bg-[#070912] pb-8 pt-24 sm:pt-28 lg:min-h-screen lg:pb-0"
    >
      {/* Subtle Background Grid, Noise & Pointer Spotlight */}
      <div className="pointer-events-none absolute inset-0 bg-data-grid opacity-75" />
      <div className="pointer-events-none absolute inset-0 bg-noise-subtle opacity-50" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(620px circle at ${spotlight.x}% ${spotlight.y}%, rgba(0, 212, 255, 0.08), rgba(139, 92, 246, 0.04) 38%, transparent 72%)`,
        }}
      />

      {/* Subtle Ambient Background Gradient Orbs */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.07, 1], opacity: [0.8, 1, 0.8] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 top-12 h-96 w-96 rounded-full bg-[#00D4FF]/14 blur-[135px]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1.05, 1, 1.05], opacity: [0.85, 1, 0.85] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 bottom-16 h-[420px] w-[420px] rounded-full bg-[#8B5CF6]/16 blur-[145px]"
      />

      {/* Main Two-Column Content Grid */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 py-6 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Availability, Skill Strip, Name, Headline, Roles, Intro, 2 CTAs & Compact Achievement Cards */}
        <div className="min-w-0 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="mb-3.5 inline-flex max-w-full items-center gap-2 rounded-2xl border border-emerald-400/35 bg-emerald-400/10 px-3 py-1.5 font-mono text-[11px] uppercase leading-snug tracking-[0.02em] text-emerald-200 sm:whitespace-nowrap"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            <span>{PORTFOLIO_DATA.identity.availability}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.02, ease: LUXURY_EASE }}
            className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-[#CBD5E1]"
          >
            SQL &bull; Python &bull; Power BI &bull; Excel
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.04, ease: LUXURY_EASE }}
            className="font-display text-[clamp(2.25rem,4.4vw,3.4rem)] font-extrabold leading-[1.06] tracking-tight text-white"
          >
            I&apos;m <span className="gradient-text-analytics">Aditya Bhoi</span>
          </motion.h1>

          <h2 className="mt-2.5 max-w-lg text-balance font-display text-[clamp(1.22rem,2.45vw,1.72rem)] font-semibold leading-snug tracking-tight text-[#E2E8F0]">
            {headingWords.map((word, idx) => {
              const isAccent = idx >= headingWords.length - 2;
              return (
                <span key={`${word}-${idx}`}>
                  <span className="inline-block overflow-hidden pb-[0.06em] align-bottom">
                    <motion.span
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.08 + idx * 0.045,
                        ease: LUXURY_EASE,
                      }}
                      className={`inline-block ${
                        isAccent ? "gradient-text-analytics" : ""
                      }`}
                    >
                      {word}
                    </motion.span>
                  </span>
                  {idx < headingWords.length - 1 ? " " : ""}
                </span>
              );
            })}
          </h2>

          {/* Smooth Typing Role Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24, ease: LUXURY_EASE }}
            className="mt-4 flex flex-wrap items-center gap-2.5 text-sm font-medium sm:text-base"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#00D4FF]/30 bg-[#00D4FF]/10 text-[#00D4FF]">
              <Terminal className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B8C5D6]">
              Role:
            </span>
            <span className="font-mono font-semibold text-[#00D4FF]">
              {typedText}
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-[#8B5CF6] align-middle"
              />
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: LUXURY_EASE }}
            className="mt-4 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base"
          >
            {PORTFOLIO_DATA.hero.subtitle}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38, ease: LUXURY_EASE }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              href="#projects"
              onClick={(e) => scrollToSection(e, "#projects")}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6] px-5 py-3 text-xs font-bold text-[#070912] shadow-[0_0_28px_rgba(0,212,255,0.35)] transition-shadow hover:shadow-[0_0_40px_rgba(139,92,246,0.5)] sm:text-[13px]"
            >
              <span>{PORTFOLIO_DATA.hero.primaryCta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={PORTFOLIO_DATA.identity.resumeHref}
              download="Aditya-Bhoi-Resume.pdf"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-[#00D4FF]/45 bg-[#00D4FF]/10 px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#00D4FF]/20 sm:text-[13px]"
            >
              <Download className="h-4 w-4 text-[#00D4FF]" />
              <span>{PORTFOLIO_DATA.hero.secondaryCta}</span>
            </MagneticButton>
          </motion.div>

          {/* Compact Verified Project Achievement Cards (Bold Proof Metric + Unit + Title) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45, ease: LUXURY_EASE }}
            className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
          >
            {CARD_ACHIEVEMENT_META.map((card) => {
              const Icon = card.Icon;
              return (
                <a
                  key={card.title}
                  href="#projects"
                  onClick={(e) => scrollToSection(e, "#projects")}
                  className="group rounded-2xl border border-white/12 bg-[#0E1424]/80 px-3.5 py-3 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D4FF]/50 hover:bg-[#10182C] hover:shadow-[0_12px_30px_-14px_rgba(0,212,255,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-display text-lg font-extrabold tracking-tight sm:text-xl ${card.metricColor}`}
                    >
                      {card.metric}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${card.iconWrap}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-white">
                    {card.title}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-[#CBD5E1]">
                    {card.unitAndTool}
                  </p>
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* Right Column: Interactive Floating Analytics Dashboard Preview (Wide Top Trend + Dual Bottom Charts) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: LUXURY_EASE }}
          className="relative p-2 lg:col-span-6"
        >
          <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-5 w-5 rounded-tl-md border-l-2 border-t-2 border-[#00D4FF]/60" />
          <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-5 w-5 rounded-tr-md border-r-2 border-t-2 border-[#00D4FF]/60" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 rounded-bl-md border-b-2 border-l-2 border-[#8B5CF6]/60" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 rounded-br-md border-b-2 border-r-2 border-[#8B5CF6]/60" />

          <div className="glass-card relative rounded-3xl p-4 sm:p-5">
            {/* Top Window Bar */}
            <div className="flex items-center justify-between gap-2 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#00D4FF]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                <span className="ml-1 font-mono text-xs uppercase tracking-wider text-[#B8C5D6]">
                  PROJECT SNAPSHOT
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#00D4FF]">
                Interactive
              </span>
            </div>

            {/* Full-Width 3-Tab Segmented Switcher */}
            <div
              role="tablist"
              aria-label="Preview project dashboard"
              className="grid grid-cols-3 gap-1 rounded-2xl border border-white/10 bg-[#070912]/85 p-1"
            >
              {TELEMETRY_PRESETS.map((preset, idx) => {
                const active = idx === presetIdx;
                return (
                  <button
                    key={preset.id}
                    id={`hero-tab-${preset.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`hero-tabpanel-${preset.id}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setPresetIdx(idx)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`relative truncate rounded-xl px-2 py-1.5 text-center font-mono text-[11px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] sm:text-xs ${
                      active ? "text-[#070912] font-bold" : "text-[#B8C5D6] hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="heroTelemetryTab"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6]"
                      />
                    )}
                    <span className="relative z-10">{preset.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePreset.id}
                id={`hero-tabpanel-${activePreset.id}`}
                role="tabpanel"
                aria-labelledby={`hero-tab-${activePreset.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: LUXURY_EASE }}
                className="mt-3.5 space-y-3.5"
              >
                {/* Wide Top Trend Panel with Readable Y-Axis Ticks & Equal Time Steps */}
                <div className="rounded-2xl border border-white/10 bg-[#070912]/80 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 font-mono text-xs font-medium text-[#E2E8F0]">
                      <TrendingUp className="h-3.5 w-3.5 shrink-0 text-[#00D4FF]" />
                      {activePreset.trendTitle}
                    </span>
                  </div>
                  <div className="mt-2.5 h-32 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={activePreset.series}
                        margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient id="heroAreaGrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#00D4FF" stopOpacity={0.38} />
                            <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.14} />
                          </linearGradient>
                          <linearGradient id="heroLineStroke" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#00D4FF" />
                            <stop offset="100%" stopColor="#C4B5FD" />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                        <XAxis
                          dataKey="label"
                          stroke="#CBD5E1"
                          fontSize={11}
                          tickLine={false}
                          axisLine={false}
                          interval={0}
                          padding={{ left: 10, right: 10 }}
                        />
                        <YAxis
                          domain={[0, 100]}
                          ticks={[0, 50, 100]}
                          tickFormatter={(v) => `${v}%`}
                          stroke="#CBD5E1"
                          fontSize={11}
                          tickLine={false}
                          axisLine={false}
                          width={46}
                        />
                        <Tooltip
                          contentStyle={{
                            background: "#070912",
                            border: "1px solid rgba(0,212,255,0.35)",
                            borderRadius: "10px",
                            fontSize: "12px",
                            color: "#F8FAFC",
                          }}
                          formatter={(val) => [
                            `${val}%`,
                            activePreset.trendUnit,
                          ]}
                        />
                        <Area
                          type="monotone"
                          dataKey="val"
                          stroke="url(#heroLineStroke)"
                          strokeWidth={2.5}
                          dot={{ r: 3, fill: "#FFFFFF", stroke: "#00D4FF", strokeWidth: 1.5 }}
                          activeDot={{ r: 5, fill: "#00D4FF", stroke: "#FFFFFF", strokeWidth: 1.5 }}
                          fill="url(#heroAreaGrad)"
                          isAnimationActive={!prefersReducedMotion}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Bottom Split: Left BarChart (Top-Bar Highlight + Value Labels) + Right Donut & Full-Text Legend */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {/* Left BarChart */}
                  <div className="rounded-2xl border border-white/10 bg-[#070912]/80 p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-mono text-xs font-medium text-[#E2E8F0]">
                        <BarChart2 className="h-3.5 w-3.5 shrink-0 text-[#00D4FF]" />
                        {activePreset.barTitle}
                      </span>
                    </div>
                    <div className="mt-2.5 h-32 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={activePreset.bars}
                          margin={{ top: 20, right: 4, left: 4, bottom: 0 }}
                        >
                          <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                          <XAxis
                            dataKey="name"
                            stroke="#CBD5E1"
                            fontSize={11}
                            tickLine={false}
                            axisLine={false}
                            interval={0}
                          />
                          <Tooltip
                            cursor={{ fill: "rgba(255,255,255,0.04)" }}
                            contentStyle={{
                              background: "#070912",
                              border: "1px solid rgba(0,212,255,0.3)",
                              borderRadius: "10px",
                              fontSize: "12px",
                              color: "#F8FAFC",
                            }}
                            formatter={(val) => [
                              `${val}%`,
                              activePreset.barTitle,
                            ]}
                          />
                          <Bar
                            dataKey="value"
                            radius={[6, 6, 0, 0]}
                            isAnimationActive={!prefersReducedMotion}
                          >
                            {activePreset.bars.map((entry, idx) => (
                              <Cell
                                key={entry.name}
                                fill={idx === 0 ? "#00D4FF" : "rgba(124, 92, 252, 0.72)"}
                              />
                            ))}
                            <LabelList
                              dataKey="value"
                              position="top"
                              fill="#E2E8F0"
                              fontSize={10}
                              formatter={(val) => `${val}%`}
                            />
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Right Donut Chart + Unclipped Legend */}
                  <div className="rounded-2xl border border-white/10 bg-[#070912]/80 p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-mono text-xs font-medium text-[#E2E8F0]">
                        <PieChartIcon className="h-3.5 w-3.5 shrink-0 text-[#C4B5FD]" />
                        {activePreset.donutTitle}
                      </span>
                    </div>
                    <div className="mt-2 flex h-32 items-center gap-2.5">
                      <div className="relative h-[84px] w-[84px] shrink-0">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Tooltip
                              contentStyle={{
                                background: "#070912",
                                border: "1px solid rgba(139,92,246,0.35)",
                                borderRadius: "10px",
                                fontSize: "12px",
                                color: "#F8FAFC",
                              }}
                              formatter={(val) => [
                                `${Number(val).toLocaleString()}${activePreset.donutUnit === "%" ? "%" : ` ${activePreset.donutUnit}`}`,
                                activePreset.donutTitle,
                              ]}
                            />
                            <Pie
                              data={activePreset.donut}
                              dataKey="value"
                              nameKey="name"
                              innerRadius={26}
                              outerRadius={39}
                              paddingAngle={3}
                              isAnimationActive={!prefersReducedMotion}
                            >
                              {activePreset.donut.map((slice) => (
                                <Cell key={slice.name} fill={slice.color} stroke="none" />
                              ))}
                            </Pie>
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                          <span className="font-display text-[11px] font-bold leading-none text-white">
                            {activePreset.donutCenterTop}
                          </span>
                          <span className="mt-0.5 font-mono text-[9px] leading-none text-[#CBD5E1]">
                            {activePreset.donutCenterSub}
                          </span>
                        </div>
                      </div>

                      <ul className="min-w-0 flex-1 space-y-1.5 text-xs">
                        {activePreset.donut.map((slice) => (
                          <li key={slice.name} className="flex items-center justify-between gap-1.5">
                            <span className="flex items-center gap-1.5 text-[#E2E8F0]">
                              <span
                                className="h-2 w-2 shrink-0 rounded-full"
                                style={{ backgroundColor: slice.color }}
                              />
                              <span className="whitespace-nowrap">{slice.name}</span>
                            </span>
                            <span className="shrink-0 font-mono text-[11px] font-semibold text-white">
                              {activePreset.donutUnit === "%"
                                ? `${slice.value}%`
                                : slice.value.toLocaleString()}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Verified Project KPI Footer Pill */}
                <div className="flex items-center gap-2 rounded-xl border border-[#00D4FF]/25 bg-[#070912]/85 px-3.5 py-2 font-mono text-xs text-[#E2E8F0]">
                  <Activity className="h-3.5 w-3.5 shrink-0 text-[#00D4FF]" />
                  <span className="truncate">{activePreset.footerSummary}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Subtle Ambient Bottom Horizon Glow Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-14 w-full opacity-50"
      >
        <defs>
          <linearGradient id="heroWaveGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <path
          d="M0,44 C260,86 520,10 740,48 C960,84 1210,18 1440,54"
          fill="none"
          stroke="url(#heroWaveGrad)"
          strokeWidth="1.6"
        />
      </svg>

      {/* Standalone Scroll Cue with Comfortable Vertical Clearance */}
      <div className="relative z-10 mx-auto hidden w-full max-w-6xl justify-center px-5 pb-7 pt-4 sm:flex sm:px-8">
        <a
          href="#about"
          onClick={(e) => scrollToSection(e, "#about")}
          aria-label="Scroll to About Me"
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#CBD5E1] transition-colors hover:text-white"
        >
          <span>Scroll</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#0E1424] transition-colors group-hover:border-[#00D4FF]/60">
            <ArrowDown className="h-3.5 w-3.5 text-[#00D4FF]" />
          </span>
        </a>
      </div>
    </section>
  );
}
