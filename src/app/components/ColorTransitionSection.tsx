import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

interface ColorTransitionSectionProps {
  children: React.ReactNode;
  darkBg?: boolean;
}

export function ColorTransitionSection({ children, darkBg = false }: ColorTransitionSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.9, 1, 1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [100, 0, 0, -50]);

  return (
    <motion.div
      ref={ref}
      style={{
        opacity,
        scale,
        y,
      }}
      className={`relative ${
        darkBg
          ? "bg-gradient-to-br from-black via-gray-900 to-black"
          : "bg-white"
      }`}
    >
      {children}
    </motion.div>
  );
}

export function SlideInSection({ children, direction = "left" }: { children: React.ReactNode; direction?: "left" | "right" }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    direction === "left" ? [-200, 0, 100] : [200, 0, -100]
  );

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.5]);

  return (
    <motion.div
      ref={ref}
      style={{
        x,
        opacity,
      }}
      className="relative"
    >
      {children}
    </motion.div>
  );
}
