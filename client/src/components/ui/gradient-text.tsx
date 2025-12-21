import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  gradient?: 'blue' | 'purple' | 'green' | 'gold' | 'rainbow';
  animate?: boolean;
}

const gradients = {
  blue: 'from-blue-400 via-blue-500 to-cyan-400',
  purple: 'from-purple-400 via-pink-500 to-purple-600',
  green: 'from-green-400 via-emerald-500 to-teal-400',
  gold: 'from-yellow-400 via-amber-500 to-orange-400',
  rainbow: 'from-blue-400 via-purple-500 to-pink-500',
};

export function GradientText({
  children,
  className,
  gradient = 'blue',
  animate = false,
}: GradientTextProps) {
  const baseClasses = cn(
    'bg-gradient-to-r bg-clip-text text-transparent',
    gradients[gradient],
    className
  );

  if (animate) {
    return (
      <motion.span
        className={cn(baseClasses, 'bg-[length:200%_auto]')}
        animate={{
          backgroundPosition: ['0% center', '200% center'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {children}
      </motion.span>
    );
  }

  return <span className={baseClasses}>{children}</span>;
}

interface GlowingBorderProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export function GlowingBorder({
  children,
  className,
  glowColor = 'rgba(59, 130, 246, 0.5)',
}: GlowingBorderProps) {
  return (
    <motion.div
      className={cn('relative rounded-2xl p-[1px]', className)}
      style={{
        background: `linear-gradient(90deg, ${glowColor}, transparent, ${glowColor})`,
        backgroundSize: '200% 100%',
      }}
      animate={{
        backgroundPosition: ['0% 0%', '200% 0%'],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      <div className="bg-black rounded-2xl h-full w-full">{children}</div>
    </motion.div>
  );
}

export default GradientText;
