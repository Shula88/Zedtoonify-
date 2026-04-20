import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Wand2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className, size = 'md', showText = true }) => {
  const sizes = {
    sm: { icon: 16, container: 'w-8 h-8', text: 'text-lg', dot: 'w-1 h-1' },
    md: { icon: 24, container: 'w-10 h-10', text: 'text-2xl', dot: 'w-1.5 h-1.5' },
    lg: { icon: 32, container: 'w-14 h-14', text: 'text-4xl', dot: 'w-2 h-2' },
    xl: { icon: 48, container: 'w-20 h-20', text: 'text-6xl', dot: 'w-3 h-3' },
  };

  const current = sizes[size];

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <motion.div 
        whileHover={{ scale: 1.05, rotate: -5 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-brand-accent to-purple-700 shadow-xl shadow-brand-accent/20",
          current.container
        )}
      >
        <div className="absolute inset-0 bg-white/10 rounded-2xl border border-white/20" />
        <Wand2 size={current.icon} className="text-white relative z-10" />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -top-1 -right-1"
        >
          <Sparkles size={current.icon / 2} className="text-brand-gold fill-brand-gold" />
        </motion.div>
      </motion.div>

      {showText && (
        <div className="flex flex-col -gap-1">
          <h1 className={cn("font-black tracking-tighter uppercase italic text-white flex items-center", current.text)}>
            ZED<span className="text-brand-accent">TOON</span>
            <motion.span 
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
              className={cn("bg-brand-gold rounded-full ml-1", current.dot)}
            />
          </h1>
          {size !== 'sm' && (
            <p className="text-[10px] font-black tracking-[0.3em] uppercase text-brand-dim leading-none ml-1">
              AI Character Studio
            </p>
          )}
        </div>
      )}
    </div>
  );
};
