import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useState } from "react";

export function Advanced3DScanning() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      setMousePosition({ x: clientX, y: clientY });
      mouseX.set((clientX / innerWidth - 0.5) * 40);
      mouseY.set((clientY / innerHeight - 0.5) * 40);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Scanning Grid with Perspective */}
      <motion.div
        style={{
          rotateX: useTransform(y, [-40, 40], [-15, 15]),
          rotateY: useTransform(x, [-40, 40], [15, -15]),
        }}
        className="absolute inset-0 perspective-1000"
      >
        <svg className="w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="scan-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <motion.path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="#DC2626"
                strokeWidth="0.5"
                animate={{
                  strokeOpacity: [0.2, 0.8, 0.2],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </pattern>
            <linearGradient id="scan-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#DC2626" stopOpacity="0" />
              <stop offset="50%" stopColor="#DC2626" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#scan-grid)" />
        </svg>
      </motion.div>

      {/* Vertical Scanning Laser Beams */}
      <motion.div
        animate={{
          y: ["0%", "100%", "0%"],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-0 right-0 h-2"
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(220, 38, 38, 0.6), transparent)",
          filter: "blur(8px)",
          boxShadow: "0 0 60px rgba(220, 38, 38, 0.8)",
        }}
      />

      <motion.div
        animate={{
          y: ["100%", "0%", "100%"],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "linear",
          delay: 2,
        }}
        className="absolute left-0 right-0 h-2"
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(220, 38, 38, 0.4), transparent)",
          filter: "blur(6px)",
          boxShadow: "0 0 40px rgba(220, 38, 38, 0.6)",
        }}
      />

      {/* Horizontal Scanning Lines */}
      <motion.div
        animate={{
          x: ["0%", "100%", "0%"],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-0 bottom-0 w-1"
        style={{
          background: "linear-gradient(to right, transparent, rgba(220, 38, 38, 0.5), transparent)",
          filter: "blur(4px)",
        }}
      />

      {/* 3D Floating Scan Boxes */}
      <motion.div
        style={{
          x,
          y,
          rotateX: useTransform(y, [-40, 40], [-10, 10]),
          rotateY: useTransform(x, [-40, 40], [10, -10]),
        }}
        className="absolute top-1/4 left-1/4 preserve-3d"
      >
        <ScanBox size={120} delay={0} />
      </motion.div>

      <motion.div
        style={{
          x: useTransform(x, (val) => -val),
          y: useTransform(y, (val) => -val),
          rotateX: useTransform(y, [-40, 40], [10, -10]),
          rotateY: useTransform(x, [-40, 40], [-10, 10]),
        }}
        className="absolute top-2/3 right-1/4 preserve-3d"
      >
        <ScanBox size={100} delay={1} />
      </motion.div>

      <motion.div
        style={{
          x: useTransform(x, (val) => val * 0.5),
          y: useTransform(y, (val) => val * 0.5),
          rotateX: useTransform(y, [-40, 40], [-5, 5]),
          rotateY: useTransform(x, [-40, 40], [5, -5]),
        }}
        className="absolute bottom-1/4 left-1/2 preserve-3d"
      >
        <ScanBox size={80} delay={2} />
      </motion.div>

      {/* Scanning Corner Brackets */}
      {["top-left", "top-right", "bottom-left", "bottom-right"].map((corner, idx) => (
        <motion.div
          key={corner}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [0.95, 1.05, 0.95],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: idx * 0.5,
          }}
          className={`absolute ${
            corner === "top-left"
              ? "top-12 left-12"
              : corner === "top-right"
              ? "top-12 right-12"
              : corner === "bottom-left"
              ? "bottom-12 left-12"
              : "bottom-12 right-12"
          }`}
        >
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <motion.path
              d={
                corner.includes("top") && corner.includes("left")
                  ? "M 0 30 L 0 0 L 30 0"
                  : corner.includes("top") && corner.includes("right")
                  ? "M 50 0 L 80 0 L 80 30"
                  : corner.includes("bottom") && corner.includes("left")
                  ? "M 0 50 L 0 80 L 30 80"
                  : "M 50 80 L 80 80 L 80 50"
              }
              stroke="#DC2626"
              strokeWidth="3"
              strokeLinecap="round"
              animate={{
                pathLength: [0, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
          </svg>
        </motion.div>
      ))}

      {/* Animated Data Streams */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: ["0%", "-100%"],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 4,
            ease: "linear",
          }}
          className="absolute bottom-0 w-0.5 h-32 bg-gradient-to-t from-red-500/60 via-red-500/40 to-transparent"
          style={{
            left: `${5 + (i * 4.5)}%`,
          }}
        />
      ))}

      {/* Holographic Particles with Physics */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          animate={{
            y: [0, -window.innerHeight],
            x: [0, (Math.random() - 0.5) * 100],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeOut",
          }}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: 0,
            background: "radial-gradient(circle, rgba(220, 38, 38, 0.8), transparent)",
            boxShadow: "0 0 10px rgba(220, 38, 38, 0.6)",
          }}
        />
      ))}

      {/* Radar Sweep Effect */}
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%]"
        style={{
          background: "conic-gradient(from 0deg, transparent 0deg, rgba(220, 38, 38, 0.15) 30deg, transparent 60deg)",
        }}
      />

      {/* Pulsing Circles */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={`circle-${i}`}
          animate={{
            scale: [0, 2.5],
            opacity: [0.6, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 1.3,
            ease: "easeOut",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-2 border-red-500/30 rounded-full"
        />
      ))}

      {/* Technical Readout Overlays */}
      <motion.div
        animate={{
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="absolute top-20 right-20 text-red-500 font-mono text-xs space-y-1"
      >
        <div>SCAN: ACTIVE</div>
        <div>FREQ: 2.4GHz</div>
        <div>PRECISION: 99.8%</div>
      </motion.div>
    </div>
  );
}

function ScanBox({ size, delay }: { size: number; delay: number }) {
  return (
    <motion.div
      animate={{
        rotateX: [0, 360],
        rotateY: [0, 360],
        rotateZ: [0, 360],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear",
        delay,
      }}
      className="preserve-3d"
      style={{ width: size, height: size }}
    >
      {/* Cube Faces */}
      {[
        { transform: `translateZ(${size / 2}px)` },
        { transform: `translateZ(-${size / 2}px) rotateY(180deg)` },
        { transform: `rotateY(90deg) translateZ(${size / 2}px)` },
        { transform: `rotateY(-90deg) translateZ(${size / 2}px)` },
        { transform: `rotateX(90deg) translateZ(${size / 2}px)` },
        { transform: `rotateX(-90deg) translateZ(${size / 2}px)` },
      ].map((face, idx) => (
        <motion.div
          key={idx}
          animate={{
            opacity: [0.1, 0.3, 0.1],
            borderColor: ["rgba(220, 38, 38, 0.2)", "rgba(220, 38, 38, 0.8)", "rgba(220, 38, 38, 0.2)"],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: idx * 0.2,
          }}
          className="absolute inset-0 border border-red-500/30 backdrop-blur-sm"
          style={{
            transform: face.transform,
            background: "linear-gradient(135deg, rgba(220, 38, 38, 0.05), rgba(220, 38, 38, 0.1))",
          }}
        />
      ))}
    </motion.div>
  );
}
