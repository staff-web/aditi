import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

interface Parallax3DImageProps {
  src: string;
  alt: string;
  className?: string;
  speed?: number;
}

export function Parallax3DImage({ src, alt, className = "", speed = 0.5 }: Parallax3DImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100 * speed]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [-10, 0, -10]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{
          y,
          scale,
          rotateX,
        }}
        className="h-full"
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </motion.div>
    </div>
  );
}
