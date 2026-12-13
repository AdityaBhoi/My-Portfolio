import { useReducedMotion } from "framer-motion";
import { ArrowUp, BarChart3, Mail } from "lucide-react";
import { type MouseEvent } from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from "./BrandIcons";
import { MagneticButton } from "./MagneticButton";

export function Footer() {
  const prefersReducedMotion = useReducedMotion();

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const handleNav = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const socials = [
    {
      label: "GitHub",
      href: PORTFOLIO_DATA.profiles.items.find((p) => p.name === "GitHub")?.url,
      Icon: GithubIcon,
    },
    {
      label: "LinkedIn",
      href: PORTFOLIO_DATA.profiles.items.find((p) => p.name === "LinkedIn")?.url,
      Icon: LinkedinIcon,
    },
    {
      label: "LeetCode",
      href: PORTFOLIO_DATA.profiles.items.find((p) => p.name === "LeetCode" && p.isConfigured)?.url,
      Icon: LeetcodeIcon,
    },
    {
      label: "Email",
      href: `mailto:${PORTFOLIO_DATA.identity.contactEmail}`,
      Icon: Mail,
    },
  ].filter((s): s is { label: string; href: string; Icon: typeof GithubIcon } => Boolean(s.href));

  return (
    <footer className="relative overflow-hidden bg-[#05070E] pb-8 pt-10">
      <div
        aria-hidden="true"
        className="gradient-text-analytics pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00D4FF] via-[#8B5CF6] to-[#00D4FF] opacity-80"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => handleNav(e, "#home")}
              className="inline-flex items-center gap-2.5 font-mono text-sm font-semibold text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00D4FF]/35 bg-[#0E1424] text-[#00D4FF]">
                <BarChart3 className="h-4 w-4" />
              </span>
              <span>{PORTFOLIO_DATA.identity.brandTitle}</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#CBD5E1]">
              Turning raw data into clear insights, interactive dashboards, and smarter business decisions.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B8C5D6]">
              Quick Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {PORTFOLIO_DATA.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className="text-[#CBD5E1] transition-colors hover:text-[#00D4FF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start md:col-span-3 md:items-end">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B8C5D6]">
              Connect
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#0E1424] text-[#94A3B8] transition-colors hover:border-[#00D4FF]/60 hover:text-[#00D4FF]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <div className="mt-6">
              <MagneticButton
                onClick={handleBackToTop}
                ariaLabel="Back to top"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#0E1424] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#00D4FF]/60"
              >
                <span>Back to Top</span>
                <ArrowUp className="h-3.5 w-3.5 text-[#00D4FF]" />
              </MagneticButton>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#CBD5E1] sm:flex-row">
          <p>
            &copy; {PORTFOLIO_DATA.identity.year} {PORTFOLIO_DATA.identity.name}.
            All rights reserved.
          </p>
          <p className="font-mono text-xs">
            Built with React, TypeScript, and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
