"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
}

/**
 * MagneticButton
 * ──────────────
 * A button with a 20px magnetic pull radius.
 * On hover, the button follows the cursor subtly.
 * On click, triggers a satisfying spring-based scale animation.
 */
export function MagneticButton({
  children,
  className = "",
  onClick,
  variant = "primary",
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 300, damping: 20, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (!ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) * 0.15;
    const deltaY = (e.clientY - centerY) * 0.15;

    x.set(deltaX);
    y.set(deltaY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyles = {
    primary:
      "bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/20",
    secondary:
      "bg-zinc-800/60 hover:bg-zinc-700/60 text-zinc-200 border border-white/10",
    ghost:
      "bg-transparent hover:bg-white/5 text-zinc-400 hover:text-zinc-200",
  };

  return (
    <motion.button
      ref={ref}
      className={`
        relative px-5 py-2.5 rounded-xl font-medium text-sm
        transition-colors duration-200
        disabled:opacity-40 disabled:cursor-not-allowed
        ${baseStyles[variant]}
        ${className}
      `}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 500, damping: 30, mass: 1 }}
    >
      {children}
    </motion.button>
  );
}
