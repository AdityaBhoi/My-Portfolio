import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useRef, useState, type MouseEvent, type ReactNode } from "react";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  className?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  download,
  target,
  rel,
  type = "button",
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      setOffset({
        x: (e.clientX - (rect.left + rect.width / 2)) * 0.22,
        y: (e.clientY - (rect.top + rect.height / 2)) * 0.22,
      });
    },
    [prefersReducedMotion]
  );

  const onMouseLeave = useCallback(() => {
    setOffset({ x: 0, y: 0 });
  }, []);

  const wrapperClass = className.includes("w-full") ? "flex w-full" : "inline-flex";

  if (href) {
    return (
      <div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className={wrapperClass}
      >
        <motion.a
          href={href}
          download={download}
          target={target}
          rel={rel}
          onClick={onClick}
          aria-label={ariaLabel}
          animate={offset}
          transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.4 }}
          className={className}
        >
          {children}
        </motion.a>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={wrapperClass}
    >
      <motion.button
        type={type}
        disabled={disabled}
        onClick={onClick}
        aria-label={ariaLabel}
        animate={offset}
        transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.4 }}
        className={className}
      >
        {children}
      </motion.button>
    </div>
  );
}
