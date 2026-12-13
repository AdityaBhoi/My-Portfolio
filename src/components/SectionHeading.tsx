import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { LUXURY_EASE } from "../animations/projectVariants";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  highlightWords?: number;
  keepHighlightTogether?: boolean;
  subtitle?: string;
  align?: "split" | "left";
}

export function SectionHeading({
  index,
  label,
  title,
  highlightWords = 1,
  keepHighlightTogether = false,
  subtitle,
  align = "split",
}: SectionHeadingProps) {
  const words = title.split(" ");
  const splitIdx =
    highlightWords > 0 ? Math.max(0, words.length - highlightWords) : words.length;
  const leadingWords = keepHighlightTogether ? words.slice(0, splitIdx) : words;
  const trailingWords = keepHighlightTogether ? words.slice(splitIdx) : [];
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.05 });

  const renderWord = (word: string, idx: number, isHighlighted: boolean) => (
    <span
      key={`${word}-${idx}`}
      className="mr-[0.24em] inline-block overflow-hidden pb-[0.06em] align-bottom"
    >
      <motion.span
        initial={{ y: "100%", opacity: 0 }}
        animate={inView ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
        transition={{
          duration: 0.6,
          delay: idx * 0.04,
          ease: LUXURY_EASE,
        }}
        className={`inline-block ${isHighlighted ? "gradient-text-analytics" : ""}`}
      >
        {word}
      </motion.span>
    </span>
  );

  return (
    <div ref={containerRef} className="relative">
      {/* Architectural Index Rule */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.5, ease: LUXURY_EASE }}
        className="mb-4 flex items-center gap-3"
      >
        <span className="font-mono text-xs font-bold tracking-[0.22em] text-[#00D4FF]">
          {index}
        </span>
        <motion.span
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="h-px w-10 origin-left bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6]"
        />
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#94A3B8]">
          {label}
        </span>
      </motion.div>

      <div
        className={
          align === "split"
            ? "flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
            : "max-w-3xl"
        }
      >
        <h2 className="max-w-2xl font-display text-[clamp(1.85rem,4.4vw,3.15rem)] font-bold leading-[1.08] tracking-tight text-[#F8FAFC]">
          {leadingWords.map((word, idx) =>
            renderWord(
              word,
              idx,
              !keepHighlightTogether &&
                highlightWords > 0 &&
                idx >= words.length - highlightWords
            )
          )}
          {trailingWords.length > 0 && (
            <span className="inline-block whitespace-nowrap">
              {trailingWords.map((word, idx) =>
                renderWord(word, splitIdx + idx, true)
              )}
            </span>
          )}
        </h2>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.55, delay: 0.12, ease: LUXURY_EASE }}
            className={
              align === "split"
                ? "max-w-md text-sm leading-relaxed text-[#94A3B8]"
                : "mt-4 max-w-xl text-sm leading-relaxed text-[#94A3B8] sm:text-base"
            }
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  );
}
