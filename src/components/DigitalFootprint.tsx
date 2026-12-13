import { motion } from "framer-motion";
import { BarChart2, Mail } from "lucide-react";
import { type ComponentType } from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import {
  GithubIcon,
  HackerrankIcon,
  KaggleIcon,
  LeetcodeIcon,
  LinkedinIcon,
  TableauIcon,
} from "./BrandIcons";

const PROFILE_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  kaggle: KaggleIcon,
  leetcode: LeetcodeIcon,
  hackerrank: HackerrankIcon,
  email: Mail,
  tableau: TableauIcon,
  powerbi: BarChart2,
};

const BRAND_TILE_THEME: Record<
  string,
  { card: string; iconColor: string; labelColor: string }
> = {
  github: {
    card: "border-white/20 bg-white/[0.04] shadow-[0_0_30px_-10px_rgba(255,255,255,0.24)] hover:border-white/55 hover:shadow-[0_0_38px_-6px_rgba(255,255,255,0.36)]",
    iconColor: "text-white",
    labelColor: "text-white/95",
  },
  linkedin: {
    card: "border-sky-500/35 bg-sky-500/[0.06] shadow-[0_0_30px_-10px_rgba(14,165,233,0.34)] hover:border-sky-400/75 hover:shadow-[0_0_40px_-6px_rgba(14,165,233,0.5)]",
    iconColor: "text-sky-400",
    labelColor: "text-sky-300",
  },
  leetcode: {
    card: "border-amber-500/35 bg-amber-500/[0.06] shadow-[0_0_30px_-10px_rgba(245,158,11,0.34)] hover:border-amber-400/75 hover:shadow-[0_0_40px_-6px_rgba(245,158,11,0.5)]",
    iconColor: "text-amber-400",
    labelColor: "text-amber-300",
  },
  email: {
    card: "border-emerald-500/35 bg-emerald-500/[0.06] shadow-[0_0_30px_-10px_rgba(16,185,129,0.32)] hover:border-emerald-400/75 hover:shadow-[0_0_40px_-6px_rgba(16,185,129,0.48)]",
    iconColor: "text-emerald-400",
    labelColor: "text-emerald-300",
  },
  hackerrank: {
    card: "border-emerald-500/35 bg-emerald-500/[0.06] shadow-[0_0_30px_-10px_rgba(16,185,129,0.34)] hover:border-emerald-400/75",
    iconColor: "text-emerald-400",
    labelColor: "text-emerald-300",
  },
  kaggle: {
    card: "border-[#00D4FF]/35 bg-[#00D4FF]/[0.06] shadow-[0_0_30px_-10px_rgba(0,212,255,0.34)] hover:border-[#00D4FF]/75",
    iconColor: "text-[#00D4FF]",
    labelColor: "text-[#00D4FF]",
  },
};

export function DigitalFootprint() {
  const configuredProfiles = PORTFOLIO_DATA.profiles.items.filter(
    (p) => p.isConfigured && Boolean(p.url)
  );

  return (
    <section
      aria-label="Developer and coding profiles"
      className="relative overflow-hidden bg-[#070912] py-6 sm:py-8"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {configuredProfiles.map((profile, idx) => {
            const Icon = PROFILE_ICONS[profile.iconKey] ?? GithubIcon;
            const theme =
              BRAND_TILE_THEME[profile.iconKey] ?? BRAND_TILE_THEME.github;
            const isExternal = profile.url.startsWith("http");

            return (
              <motion.a
                key={profile.name}
                href={profile.url}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={`Open ${profile.name} profile`}
                title={profile.handle}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -5, scale: 1.04 }}
                className={`group flex h-28 w-28 flex-col items-center justify-center gap-3 rounded-2xl border backdrop-blur-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] sm:h-32 sm:w-32 sm:rounded-3xl ${theme.card}`}
              >
                <Icon
                  className={`h-8 w-8 transition-transform duration-300 group-hover:scale-110 sm:h-9 sm:w-9 ${theme.iconColor}`}
                />
                <span
                  className={`font-mono text-[11px] font-bold uppercase tracking-[0.16em] ${theme.labelColor}`}
                >
                  {profile.name}
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
