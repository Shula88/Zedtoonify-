import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, DollarSign, TrendingUp } from 'lucide-react';

interface AdOverlayProps {
  onDismiss: (earned: number) => void;
}

export function AdOverlay({ onDismiss }: AdOverlayProps) {
  const [timeLeft, setTimeLeft] = useState(5);
  const [canClose, setCanClose] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setCanClose(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const ads = [
    {
      title: "Stream the Latest Toons",
      desc: "Get 1 month of premium streaming for only $1.99. Limited time offer!",
      image: "https://picsum.photos/seed/toon/600/800",
      cta: "Learn More"
    },
    {
      title: "New AI Filters Pack",
      desc: "Unlock the 'Neon Punk' style for your ZedToonify creations today.",
      image: "https://picsum.photos/seed/neon/600/800",
      cta: "View Pack"
    }
  ];

  const currentAd = ads[Math.floor(Math.random() * ads.length)];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
    >
      <div className="relative w-full max-w-lg aspect-[9/16] bg-brand-sidebar rounded-[2.5rem] overflow-hidden border border-brand-accent/30 shadow-2xl flex flex-col">
        {/* Ad Badge */}
        <div className="absolute top-6 left-6 z-20">
          <span className="bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10 flex items-center gap-2">
            <DollarSign size={10} className="text-brand-gold" /> Sponsored Content
          </span>
        </div>

        {/* Close Button */}
        <div className="absolute top-6 right-6 z-20">
          {canClose ? (
            <button 
              onClick={() => onDismiss(50)}
              className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
            >
              <X size={20} />
            </button>
          ) : (
            <div className="w-10 h-10 bg-black/60 backdrop-blur-md text-white rounded-full flex items-center justify-center font-black text-sm border border-white/10">
              {timeLeft}
            </div>
          )}
        </div>

        {/* Ad Image Content */}
        <div className="flex-grow relative">
          <img src={currentAd.image} alt="ad" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-sidebar via-transparent to-transparent" />
        </div>

        {/* Ad Details */}
        <div className="p-8 text-center bg-brand-sidebar">
          <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-2">{currentAd.title}</h3>
          <p className="text-brand-dim text-sm font-medium mb-8 leading-relaxed">
            {currentAd.desc}
          </p>
          <button className="w-full bg-brand-accent text-white py-5 rounded-2xl font-black text-xl shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-3 uppercase italic">
            <ExternalLink size={24} />
            {currentAd.cta}
          </button>
          
          <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-black text-brand-dim uppercase tracking-widest">
            <TrendingUp size={12} className="text-brand-gold" />
            Earning Revenue for ZedToonify
          </div>
        </div>
      </div>
    </motion.div>
  );
}
