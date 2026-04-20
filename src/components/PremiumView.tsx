import React from 'react';
import { motion } from 'motion/react';
import { Crown, Check, Sparkles, Rocket, Zap, ShieldCheck, TrendingUp, DollarSign, ArrowUpRight, Coins, Users, Play } from 'lucide-react';

interface PremiumViewProps {
  onWatchAd?: () => void;
}

export const PremiumView: React.FC<PremiumViewProps> = ({ onWatchAd }) => {
  const features = [
    "Unlimited AI Transformations",
    "Unlock 50+ Premium Styles",
    "Remove Watermarks",
    "HD Video Exports",
    "Cloud Sync Creation",
    "Priority AI Processing",
    "Exclusive Music Tracks"
  ];

  const earningsStats = [
    { label: "Total Downloads", value: "12,405", icon: ArrowUpRight },
    { label: "Style Usage", value: "8,920", icon: TrendingUp },
    { label: "Net Earnings", value: "$1,250", icon: DollarSign },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-20">
      {/* Creator Dashboard Section */}
      <div className="mb-24 bg-brand-sidebar border border-brand-border rounded-[3rem] p-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent opacity-5 blur-[100px]" />
        
        <div className="flex flex-col lg:flex-row justify-between items-center gap-12 relative z-10">
          <div className="flex-grow">
            <div className="flex items-center gap-2 text-brand-gold mb-2">
              <TrendingUp size={20} />
              <span className="font-black uppercase tracking-[0.2em] text-[10px]">Creator Program Active</span>
            </div>
            <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-4">You're Earning Money!</h2>
            <p className="text-brand-dim font-medium max-w-lg mb-8">
              Every time someone downloads a creation using your style or likes your art, you earn ZED Credits. Convert them to real cash or premium months.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {earningsStats.map((stat, i) => (
                <div key={i} className="bg-brand-card p-4 rounded-2xl border border-brand-border">
                  <div className="flex items-center gap-2 text-brand-dim mb-1">
                    <stat.icon size={12} />
                    <span className="text-[10px] font-black uppercase tracking-widest">{stat.label}</span>
                  </div>
                  <p className="text-2xl font-black text-white">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-auto flex flex-col gap-4">
            <div className="bg-brand-card border border-brand-accent/30 p-8 rounded-3xl text-center">
              <p className="text-brand-dim font-black uppercase tracking-widest text-xs mb-2">Current Balance</p>
              <div className="flex items-center justify-center gap-3 mb-6">
                <Coins className="text-brand-gold" size={32} />
                <span className="text-5xl font-black text-white">2,500</span>
                <span className="text-brand-gold font-black text-xl italic uppercase">Zed</span>
              </div>
              <button className="w-full bg-brand-accent text-white py-4 rounded-xl font-black text-sm shadow-xl hover:brightness-110 active:scale-95 transition-all uppercase italic">
                Withdraw Earnings
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Earn More Section */}
      <div className="mb-24">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px bg-brand-border flex-grow" />
          <h3 className="text-xl font-black uppercase italic tracking-tighter shrink-0">Boost Your Earnings</h3>
          <div className="h-px bg-brand-border flex-grow" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-brand-sidebar border border-brand-border p-8 rounded-[2.5rem] flex items-center gap-6 group hover:border-brand-accent transition-colors">
            <div className="w-16 h-16 bg-brand-accent/10 rounded-2xl flex items-center justify-center text-brand-accent group-hover:scale-110 transition-transform">
              <Users size={32} />
            </div>
            <div className="text-left flex-grow">
              <p className="text-lg font-black tracking-tight">Refer a Friend</p>
              <p className="text-brand-dim text-sm font-bold">Earn 500 ZED for every successful join.</p>
            </div>
            <button className="bg-brand-card px-4 py-2 rounded-xl text-[10px] font-black uppercase border border-brand-border hover:border-brand-accent shadow-sm">Invite</button>
          </div>
          
          <div className="bg-brand-sidebar border border-brand-border p-8 rounded-[2.5rem] flex items-center gap-6 group hover:border-brand-gold transition-colors">
            <div className="w-16 h-16 bg-brand-gold/10 rounded-2xl flex items-center justify-center text-brand-gold group-hover:scale-110 transition-transform">
              <Play size={32} className="fill-current" />
            </div>
            <div className="text-left flex-grow">
              <p className="text-lg font-black tracking-tight">Daily Ad Reward</p>
              <p className="text-brand-dim text-sm font-bold">Watch a short clip to instantly earn 50 ZED.</p>
            </div>
            <button 
              onClick={onWatchAd}
              className="bg-brand-card px-4 py-2 rounded-xl text-[10px] font-black uppercase border border-brand-border hover:border-brand-gold shadow-sm"
            >
              Watch
            </button>
          </div>
        </div>
      </div>

      <div className="text-center mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="inline-flex items-center gap-2 bg-brand-accent text-white px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-[0.2em] mb-4 shadow-lg"
        >
          <Sparkles size={14} /> Professional Creator Choice
        </motion.div>
        <h1 className="text-6xl md:text-7xl font-black tracking-tighter uppercase italic mb-4">
          Upgrade to <span className="text-brand-accent">ZED PRO</span>
        </h1>
        <p className="text-brand-dim font-medium text-xl max-w-2xl mx-auto">
          Take your creations to the next level with exclusive 3D filters, HD exports, and unlimited AI access.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Standard Plan */}
        <div className="bg-brand-sidebar p-10 rounded-[3rem] border border-brand-border flex flex-col">
          <div className="mb-8">
            <h3 className="text-2xl font-black mb-1">Standard</h3>
            <p className="text-brand-dim font-black uppercase text-[10px] tracking-widest">Always Free</p>
          </div>
          <div className="text-5xl font-black mb-8">$0<span className="text-xl text-brand-dim">/mo</span></div>
          
          <div className="flex-grow space-y-4 mb-10">
            {["3 AI Toons per day", "Standard Styles", "Basic Export", "Community Gallery"].map((f, i) => (
              <div key={i} className="flex items-center gap-3 text-brand-dim font-bold">
                <Check size={18} className="text-brand-accent/50" />
                {f}
              </div>
            ))}
          </div>

          <button className="w-full py-4 rounded-2xl border border-brand-border text-brand-dim font-black text-sm hover:border-brand-accent hover:text-white transition-all">
            Current Plan
          </button>
        </div>

        {/* Pro Plan */}
        <div className="bg-brand-card p-10 rounded-[3rem] border border-brand-accent/50 shadow-2xl relative flex flex-col group overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-accent rounded-full opacity-10 blur-3xl" />
          
          <div className="relative z-10">
            <div className="mb-8 flex justify-between items-start">
               <div>
                  <h3 className="text-2xl font-black mb-1">PRO Yearly</h3>
                  <p className="text-brand-gold font-black uppercase text-[10px] tracking-widest flex items-center gap-1">
                    <Zap size={10} className="fill-current" /> Save 40%
                  </p>
               </div>
               <Crown className="text-brand-gold animate-pulse" size={32} />
            </div>
            
            <div className="text-5xl font-black mb-8">$0.99<span className="text-xl text-brand-dim">/mo</span></div>
            
            <div className="space-y-4 mb-10">
              {features.map((f, i) => (
                <div key={i} className="flex items-center gap-3 text-white font-bold opacity-90">
                  <div className="w-5 h-5 bg-brand-accent text-white rounded-full flex items-center justify-center">
                    <Check size={12} />
                  </div>
                  {f}
                </div>
              ))}
            </div>

            <button className="w-full bg-brand-accent text-white py-5 rounded-2xl font-black text-xl shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-3 uppercase italic">
              <Rocket size={24} />
              Unlock Everything
            </button>
            <p className="text-center mt-6 text-brand-dim text-xs font-bold flex items-center justify-center gap-2">
              <ShieldCheck size={14} /> Lowest Price Guaranteed
            </p>
          </div>
        </div>
      </div>

      {/* Bank Account / Payout Section */}
      <div className="mt-24 bg-brand-card border border-brand-border p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500">
            <ShieldCheck size={32} />
          </div>
          <div>
            <h3 className="text-xl font-black uppercase italic tracking-tighter">Verified Payout Account</h3>
            <p className="text-brand-dim font-bold text-sm">Earnings are sent directly via Zanaco Bank</p>
          </div>
        </div>
        <div className="bg-brand-sidebar border border-brand-border px-8 py-4 rounded-2xl">
          <span className="text-brand-dim text-xs font-black uppercase tracking-widest block mb-1">Account Number</span>
          <code className="text-xl font-mono font-black text-white">5969774100185</code>
        </div>
        <button className="bg-brand-bg border border-brand-border text-white px-6 py-3 rounded-xl font-black text-sm hover:border-brand-accent transition-colors">
          Update Info
        </button>
      </div>

      <div className="mt-20 text-center">
         <p className="text-brand-dim font-black text-[10px] uppercase tracking-widest mb-6">Trusted by 1M+ Creators globally</p>
         <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-30 grayscale contrast-200">
            <span className="text-2xl font-black tracking-tighter uppercase italic">TikTok</span>
            <span className="text-2xl font-black tracking-tighter uppercase italic">Instagram</span>
            <span className="text-2xl font-black tracking-tighter uppercase italic">YouTube</span>
            <span className="text-2xl font-black tracking-tighter uppercase italic">Snapchat</span>
         </div>
      </div>
    </div>
  );
}
