import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function ProfessionalHolographicScan() {
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setScanProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Slow Moving Vertical Scan Line */}
      <motion.div
        animate={{
          top: [`${scanProgress}%`],
        }}
        className="absolute left-0 right-0 h-1 z-10"
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(220, 38, 38, 0.8), transparent)",
          boxShadow: "0 0 40px rgba(220, 38, 38, 0.6), 0 0 80px rgba(220, 38, 38, 0.4)",
        }}
      />

      {/* Horizontal Scan Grid */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            opacity: [0.1, 0.4, 0.1],
            scaleX: [0.95, 1, 0.95],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 0.2,
          }}
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent"
          style={{ top: `${i * 5}%` }}
        />
      ))}

      {/* Vertical Scan Lines */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`v-${i}`}
          animate={{
            opacity: [0.1, 0.3, 0.1],
            scaleY: [0.95, 1, 0.95],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            delay: i * 0.3,
          }}
          className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-red-500/20 to-transparent"
          style={{ left: `${i * 6.66}%` }}
        />
      ))}

      {/* Scanning Corner Brackets */}
      {["top-left", "top-right", "bottom-left", "bottom-right"].map((corner) => (
        <motion.div
          key={corner}
          animate={{
            opacity: [0.4, 1, 0.4],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
          className={`absolute z-10 ${
            corner === "top-left"
              ? "top-8 left-8"
              : corner === "top-right"
              ? "top-8 right-8"
              : corner === "bottom-left"
              ? "bottom-8 left-8"
              : "bottom-8 right-8"
          }`}
        >
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <motion.path
              d={
                corner.includes("top") && corner.includes("left")
                  ? "M 0 20 L 0 0 L 20 0"
                  : corner.includes("top") && corner.includes("right")
                  ? "M 40 0 L 60 0 L 60 20"
                  : corner.includes("bottom") && corner.includes("left")
                  ? "M 0 40 L 0 60 L 20 60"
                  : "M 40 60 L 60 60 L 60 40"
              }
              stroke="#DC2626"
              strokeWidth="2"
              strokeLinecap="round"
              animate={{
                pathLength: [0, 1, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            />
          </svg>
        </motion.div>
      ))}

      {/* Floating Holographic Particles */}
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          animate={{
            y: [0, -300],
            opacity: [0, 0.6, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 5 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeOut",
          }}
          className="absolute w-1 h-1 rounded-full bg-red-500"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: 0,
            boxShadow: "0 0 8px rgba(220, 38, 38, 0.8)",
          }}
        />
      ))}

      {/* Pulse Rings */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={`ring-${i}`}
          animate={{
            scale: [0.5, 2],
            opacity: [0.4, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 1.3,
            ease: "easeOut",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-red-500/40 rounded-full"
        />
      ))}

      {/* Radar Sweep */}
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full"
        style={{
          background: "conic-gradient(from 0deg, transparent 0deg, rgba(220, 38, 38, 0.1) 20deg, transparent 40deg)",
        }}
      />

      {/* Glowing Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"
      />

      <motion.div
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.15, 0.35, 0.15],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          delay: 2,
        }}
        className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-red-700/10 rounded-full blur-3xl"
      />
    </div>
  );
}
