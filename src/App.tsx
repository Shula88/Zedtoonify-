/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Image as ImageIcon, Video, Mic, Share2, Heart, ShieldCheck, Download, Users, Plus, Crown, Coins } from 'lucide-react';
import { cn } from './lib/utils';
import { CartoonifyView } from './components/CartoonifyView';
import { GalleryView } from './components/GalleryView';
import { PremiumView } from './components/PremiumView';
import { AdOverlay } from './components/AdOverlay';
import { Logo } from './components/Logo';

type View = 'hero' | 'create' | 'gallery' | 'premium';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('hero');
  const [balance, setBalance] = useState(2500); // Mock creator earnings in ZED credits
  const [showAd, setShowAd] = useState(false);

  // Random Ad Trigger Logic
  useEffect(() => {
    const triggerRandomAd = () => {
      // 30% chance to show ad every minute for non-premium users
      if (Math.random() > 0.7) {
        setShowAd(true);
      }
    };

    const interval = setInterval(triggerRandomAd, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  const handleAdDismiss = (earned: number) => {
    setBalance(prev => prev + earned);
    setShowAd(false);
  };

  const navItems = [
    { id: 'hero', label: 'Home', icon: Sparkles },
    { id: 'create', label: 'Create', icon: Plus },
    { id: 'gallery', label: 'Community', icon: Users },
    { id: 'premium', label: 'Premium', icon: Crown },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-text overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-sidebar/80 backdrop-blur-md border-b border-brand-border">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Logo 
            size="sm" 
            className="cursor-pointer"
            onClick={() => setCurrentView('hero')} 
          />

          <div className="hidden lg:flex items-center gap-4 bg-brand-card/50 border border-brand-border px-3 py-1.5 rounded-xl cursor-default group hover:border-brand-gold transition-colors">
            <div className="w-8 h-8 rounded-lg bg-brand-gold/10 flex items-center justify-center text-brand-gold group-hover:scale-110 transition-transform">
              <Coins size={18} />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest text-brand-dim">Earnings</span>
              <span className="text-sm font-black text-white">{balance.toLocaleString()} <span className="text-brand-gold">ZED</span></span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as View)}
                className={cn(
                  "flex items-center gap-2 py-2 px-3 rounded-lg transition-all font-medium",
                  currentView === item.id 
                    ? "bg-brand-accent text-white" 
                    : "text-brand-dim hover:text-white"
                )}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </div>

          <button 
            onClick={() => setCurrentView('premium')}
            className="hidden sm:flex items-center gap-2 bg-brand-card border border-brand-border text-white px-4 py-2 rounded-xl font-bold text-sm hover:border-brand-accent transition-colors"
          >
            <Crown size={16} className="text-brand-gold" />
            Go Pro
          </button>
        </div>
      </nav>

      <main className="flex-grow pt-16 bg-grid">
        <AnimatePresence mode="wait">
          {currentView === 'hero' && (
            <motion.div
              key="hero"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center px-4 py-20 text-center"
            >
              <div className="relative mb-8">
                <Logo size="lg" className="mb-12 justify-center" />
                <motion.div 
                  className="absolute -top-12 -left-12 w-24 h-24 bg-brand-accent rounded-full opacity-10 blur-3xl"
                  animate={{ scale: [1, 1.2, 1], x: [0, 20, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter uppercase italic">
                  Image To <br />
                  <span className="text-brand-accent relative">
                    Cartoon
                    <motion.div 
                      className="absolute -right-8 -top-8 text-brand-gold"
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Sparkles size={48} />
                    </motion.div>
                  </span>
                </h1>
              </div>
              
              <p className="max-w-2xl text-xl text-brand-dim mb-10 font-medium">
                Turn your selfies into animated masterpiece characters with voiceovers. Designed for the sophisticated creator.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-24">
                <button 
                  onClick={() => setCurrentView('create')}
                  className="bg-brand-accent text-white px-10 py-5 rounded-2xl font-black text-xl shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center gap-3 uppercase italic"
                >
                  <Plus size={28} strokeWidth={3} />
                  Start Creating
                </button>
                <button 
                  onClick={() => setCurrentView('gallery')}
                  className="bg-brand-sidebar border border-brand-border text-white px-10 py-5 rounded-2xl font-black text-xl hover:border-brand-accent transition-all flex items-center gap-3 uppercase italic"
                >
                  <Users size={28} strokeWidth={3} />
                  View Gallery
                </button>
              </div>

              {/* Demo Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
                {[
                  { icon: ImageIcon, title: "1. Upload", desc: "Pick your photo or take a fresh selfie." },
                  { icon: Video, title: "2. Toonify", desc: "Transform into anime or 3D styles." },
                  { icon: Mic, title: "3. Animated", desc: "Add motion and voice in seconds." }
                ].map((step, i) => (
                  <div key={i} className="bg-brand-sidebar p-8 rounded-3xl border border-brand-border flex flex-col items-center text-center group">
                    <div className="w-16 h-16 bg-brand-bg rounded-2xl flex items-center justify-center text-brand-accent mb-4 group-hover:bg-brand-accent group-hover:text-white transition-colors">
                      <step.icon size={32} />
                    </div>
                    <h3 className="text-2xl font-black mb-2">{step.title}</h3>
                    <p className="text-brand-dim font-medium">{step.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {currentView === 'create' && (
            <CartoonifyView 
              key="create" 
              onComplete={() => setShowAd(true)} 
            />
          )}

          {currentView === 'gallery' && (
            <GalleryView key="gallery" />
          )}

          {currentView === 'premium' && (
            <PremiumView 
              key="premium" 
              onWatchAd={() => setShowAd(true)}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-brand-sidebar py-12 px-4 border-t border-brand-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-accent rounded-lg flex items-center justify-center text-white font-black italic">
              Z
            </div>
            <span className="text-xl font-black tracking-tighter italic uppercase">
              ZED<span className="text-brand-accent">TOONIFY</span>
            </span>
          </div>
          <div className="text-brand-dim text-sm font-medium">
            © 2026 ZedToonify • Elegant Dark Pro Edition
          </div>
          <div className="flex gap-4">
            <Share2 className="text-brand-dim cursor-pointer hover:text-brand-accent transition-colors" size={20} />
            <Heart className="text-brand-dim cursor-pointer hover:text-brand-accent transition-colors" size={20} />
            <ShieldCheck className="text-brand-dim cursor-pointer hover:text-brand-accent transition-colors" size={20} />
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showAd && <AdOverlay onDismiss={handleAdDismiss} />}
      </AnimatePresence>
    </div>
  );
}
