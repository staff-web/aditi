import { motion } from 'motion/react';
import { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

interface Premium3DCardProps {
  icon?: ReactNode;
  title: string;
  description: string;
  link?: string;
  delay?: number;
  gradient?: string;
}

export function Premium3DCard({
  icon,
  title,
  description,
  link,
  delay = 0,
  gradient = 'from-red-600 to-red-700',
}: Premium3DCardProps) {
  const CardContent = () => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{
        y: -10,
        rotateX: 5,
        rotateY: 5,
        transition: { type: 'spring', stiffness: 300 },
      }}
      style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
      className="group relative h-full"
    >
      <div className="relative h-full p-8 bg-white rounded-2xl shadow-lg shadow-gray-900/5 border border-gray-200/50 hover:shadow-2xl hover:shadow-red-900/10 transition-all">
        {/* Lighting effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-50/50 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity" />

        <div className="relative">
          {icon && (
            <motion.div
              whileHover={{ scale: 1.1, rotateZ: 5 }}
              className={`w-16 h-16 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-red-900/30`}
            >
              {icon}
            </motion.div>
          )}

          <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
          <p className="text-gray-600 leading-relaxed">{description}</p>

          {link && (
            <div className="mt-6 flex items-center gap-2 text-red-600 font-semibold group-hover:gap-4 transition-all">
              Learn more
              <ArrowRight className="w-5 h-5" />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );

  if (link) {
    return (
      <Link to={link} className="block h-full">
        <CardContent />
      </Link>
    );
  }

  return <CardContent />;
}

export function GlassmorphCard({
  icon,
  title,
  description,
  delay = 0,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{
        scale: 1.05,
        y: -5,
        transition: { type: 'spring', stiffness: 300 },
      }}
      className="relative p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all"
    >
      {/* Inner glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-2xl opacity-0 hover:opacity-100 transition-opacity" />

      <div className="relative">
        <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center mb-6">
          {icon}
        </div>

        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        <p className="text-gray-300 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
