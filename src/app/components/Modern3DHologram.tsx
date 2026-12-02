import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function Modern3DHologram() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating Geometric Shapes */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          rotateX: [0, 360],
          rotateY: [0, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          x: mousePosition.x,
          y: mousePosition.y,
        }}
        className="absolute top-1/4 left-1/4 w-32 h-32"
      >
        <div className="w-full h-full relative preserve-3d">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-red-700/20 backdrop-blur-sm border border-red-500/30 rounded-2xl transform rotate-45"></div>
          <div className="absolute inset-2 bg-gradient-to-tl from-red-600/10 to-transparent border border-red-400/20 rounded-2xl transform -rotate-12"></div>
        </div>
      </motion.div>

      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 100, 0],
          rotateZ: [0, -360],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          x: -mousePosition.x,
          y: -mousePosition.y,
        }}
        className="absolute top-1/2 right-1/4 w-40 h-40"
      >
        <div className="w-full h-full relative">
          <div className="absolute inset-0 bg-gradient-to-br from-red-600/15 to-black/20 backdrop-blur-sm border border-red-500/25 rounded-full"></div>
          <div className="absolute inset-4 bg-gradient-to-tl from-red-500/10 to-transparent border border-red-400/15 rounded-full"></div>
        </div>
      </motion.div>

      {/* Holographic Grid Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DC2626" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#B91C1C" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#7F1D1D" stopOpacity="0.3" />
          </linearGradient>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <motion.path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="url(#gridGradient)"
              strokeWidth="0.5"
              animate={{
                strokeOpacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Scanning Lines */}
      <motion.div
        animate={{
          y: ["0%", "100%"],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-500/50 to-transparent blur-sm"
      />

      <motion.div
        animate={{
          y: ["100%", "0%"],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "linear",
          delay: 2,
        }}
        className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-600/40 to-transparent blur-sm"
      />

      {/* Floating Particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -300],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeOut",
          }}
          className="absolute w-1 h-1 bg-red-500/60 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: 0,
          }}
        />
      ))}

      {/* 3D Holographic Cube */}
      <motion.div
        animate={{
          rotateX: [0, 360],
          rotateY: [0, 360],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          x: mousePosition.x * 2,
          y: mousePosition.y * 2,
        }}
        className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-48 h-48 preserve-3d"
      >
        {/* Cube faces */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-red-700/10 border border-red-500/20 backdrop-blur-sm" style={{ transform: "translateZ(24px)" }}></div>
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-red-700/10 border border-red-500/20 backdrop-blur-sm" style={{ transform: "translateZ(-24px) rotateY(180deg)" }}></div>
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-red-700/10 border border-red-500/20 backdrop-blur-sm" style={{ transform: "rotateY(90deg) translateZ(24px)" }}></div>
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-red-700/10 border border-red-500/20 backdrop-blur-sm" style={{ transform: "rotateY(-90deg) translateZ(24px)" }}></div>
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-red-700/10 border border-red-500/20 backdrop-blur-sm" style={{ transform: "rotateX(90deg) translateZ(24px)" }}></div>
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-red-700/10 border border-red-500/20 backdrop-blur-sm" style={{ transform: "rotateX(-90deg) translateZ(24px)" }}></div>
      </motion.div>

      {/* Glowing Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/3 right-1/3 w-64 h-64 bg-red-600/10 rounded-full blur-3xl"
      />

      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-red-700/10 rounded-full blur-3xl"
      />

      {/* Corner Brackets */}
      {["top-left", "top-right", "bottom-left", "bottom-right"].map((corner) => (
        <motion.div
          key={corner}
          animate={{
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute ${
            corner === "top-left"
              ? "top-20 left-20"
              : corner === "top-right"
              ? "top-20 right-20"
              : corner === "bottom-left"
              ? "bottom-20 left-20"
              : "bottom-20 right-20"
          }`}
        >
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <path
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
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
