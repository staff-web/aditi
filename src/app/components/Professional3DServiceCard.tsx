import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
  gradient: string;
  image?: string;
}

export function Professional3DServiceCard({
  icon,
  title,
  description,
  link,
  gradient,
  image,
}: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative group perspective-1000"
    >
      <Link to={link}>
        <motion.div
          animate={{
            z: isHovered ? 50 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100"
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          {/* Background Image Layer */}
          {image && (
            <motion.div
              animate={{
                scale: isHovered ? 1.1 : 1,
              }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 opacity-10"
            >
              <img src={image} alt="" className="w-full h-full object-cover" />
            </motion.div>
          )}

          {/* Gradient Overlay */}
          <motion.div
            animate={{
              opacity: isHovered ? 0.15 : 0.05,
            }}
            className={`absolute inset-0 ${gradient}`}
            style={{ transform: "translateZ(10px)" }}
          />

          {/* Content */}
          <div className="relative p-8" style={{ transform: "translateZ(30px)" }}>
            {/* Icon Container */}
            <motion.div
              animate={{
                rotateZ: isHovered ? 360 : 0,
                scale: isHovered ? 1.1 : 1,
              }}
              transition={{ duration: 0.6 }}
              className={`w-20 h-20 ${gradient} rounded-2xl flex items-center justify-center mb-6 text-white shadow-xl relative overflow-hidden`}
              style={{ transform: "translateZ(40px)" }}
            >
              <motion.div
                animate={{
                  scale: isHovered ? [1, 1.5, 1] : 1,
                  opacity: isHovered ? [0.5, 0, 0.5] : 0,
                }}
                transition={{ duration: 1, repeat: isHovered ? Infinity : 0 }}
                className="absolute inset-0 bg-white rounded-2xl"
              />
              <div className="relative z-10">{icon}</div>
            </motion.div>

            {/* Title */}
            <motion.h3
              animate={{
                x: isHovered ? 5 : 0,
              }}
              className="text-2xl font-bold text-gray-900 mb-4"
              style={{ transform: "translateZ(35px)" }}
            >
              {title}
            </motion.h3>

            {/* Description */}
            <motion.p
              className="text-gray-600 leading-relaxed mb-6"
              style={{ transform: "translateZ(30px)" }}
            >
              {description}
            </motion.p>

            {/* Learn More Link */}
            <motion.div
              animate={{
                x: isHovered ? 10 : 0,
              }}
              className="flex items-center gap-2 text-red-600 font-semibold group-hover:gap-4 transition-all"
              style={{ transform: "translateZ(35px)" }}
            >
              <span>Learn More</span>
              <motion.div
                animate={{
                  x: isHovered ? 5 : 0,
                }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </motion.div>
          </div>

          {/* Holographic Border Effect */}
          <motion.div
            animate={{
              opacity: isHovered ? 1 : 0,
            }}
            className="absolute inset-0 rounded-3xl"
            style={{
              background: "linear-gradient(45deg, transparent 30%, rgba(220, 38, 38, 0.3), transparent 70%)",
              transform: "translateZ(60px)",
            }}
          />

          {/* Corner Accents */}
          <motion.div
            animate={{
              scale: isHovered ? 1 : 0,
              opacity: isHovered ? 1 : 0,
            }}
            className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-red-500 rounded-tr-2xl"
            style={{ transform: "translateZ(50px)" }}
          />
          <motion.div
            animate={{
              scale: isHovered ? 1 : 0,
              opacity: isHovered ? 1 : 0,
            }}
            className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-red-500 rounded-bl-2xl"
            style={{ transform: "translateZ(50px)" }}
          />

          {/* Floating Particles on Hover */}
          {isHovered && (
            <>
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 0, opacity: 0 }}
                  animate={{
                    y: -100,
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                  className="absolute w-1 h-1 bg-red-500 rounded-full"
                  style={{
                    left: `${10 + i * 12}%`,
                    bottom: 0,
                    transform: "translateZ(55px)",
                  }}
                />
              ))}
            </>
          )}

          {/* Shadow Layer */}
          <motion.div
            animate={{
              opacity: isHovered ? 0.5 : 0.2,
              scale: isHovered ? 1.1 : 1,
            }}
            className="absolute -inset-4 bg-gradient-to-b from-transparent via-gray-200/20 to-gray-400/30 blur-3xl -z-10 rounded-3xl"
          />
        </motion.div>
      </Link>
    </motion.div>
  );
}
