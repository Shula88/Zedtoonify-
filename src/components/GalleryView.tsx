import { motion } from 'motion/react';
import { Heart, Share2, MessageCircle, MoreHorizontal, Sparkles, Plus, DollarSign } from 'lucide-react';

interface Creation {
  id: string;
  name: string;
  creator: string;
  image: string;
  likes: number,
  style: string;
}

const GALLERY_DATA: Creation[] = [
  { id: '1', name: 'Cyber Neon', creator: 'AlexZ', image: 'https://picsum.photos/seed/cyber/600/600', likes: 1240, style: 'Classic Toon' },
  { id: '2', name: 'Manga Dream', creator: 'Sora_01', image: 'https://picsum.photos/seed/manga/600/600', likes: 890, style: 'Anime Style' },
  { id: '3', name: 'Ink Master', creator: 'Gritty_P', image: 'https://picsum.photos/seed/ink/600/600', likes: 2100, style: 'Grunge Comic' },
  { id: '4', name: 'Pixel Hero', creator: 'RetroGuy', image: 'https://picsum.photos/seed/pixel/600/600', likes: 3400, style: 'Pixel Art' },
  { id: '5', name: '3D Vibes', creator: 'Render_Me', image: 'https://picsum.photos/seed/render/600/600', likes: 5600, style: '3D Render' },
  { id: '6', name: 'Toon Life', creator: 'Maya_Art', image: 'https://picsum.photos/seed/toon/600/600', likes: 1100, style: 'Classic Toon' },
];

export function GalleryView() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div className="flex-grow">
          <div className="flex items-center gap-2 text-brand-accent mb-2">
            <Sparkles size={16} />
            <span className="font-black uppercase tracking-[0.2em] text-[10px]">Zed Community</span>
          </div>
          <h1 className="text-5xl font-black tracking-tighter uppercase italic">The Toon Gallery</h1>
          <p className="text-brand-dim font-medium text-lg max-w-xl">
            Discover the most sophisticated cartoon masterpieces from the community.
          </p>
        </div>
        <div className="flex gap-2 bg-brand-sidebar p-1.5 rounded-2xl border border-brand-border">
          <button className="bg-brand-accent text-white px-6 py-3 rounded-xl font-black text-sm shadow-lg">Trending</button>
          <button className="text-brand-dim px-6 py-3 rounded-xl font-black text-sm hover:text-white transition-colors">Newest</button>
          <button className="text-brand-dim px-6 py-3 rounded-xl font-black text-sm hover:text-white transition-colors">Featured</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {GALLERY_DATA.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-brand-sidebar rounded-[2.5rem] overflow-hidden border border-brand-border hover:border-brand-accent/50 transition-colors"
          >
            <div className="relative aspect-square overflow-hidden bg-brand-bg">
               <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
               <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className="bg-brand-sidebar/80 backdrop-blur-md text-white border border-brand-border px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest self-start">
                    {item.style}
                  </span>
                  <span className="bg-brand-gold/90 backdrop-blur-sm text-brand-bg px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-tighter flex items-center gap-1 self-start shadow-lg">
                    <DollarSign size={8} strokeWidth={4} /> Earned ${(item.likes * 0.1).toFixed(0)}
                  </span>
               </div>
               <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <button className="w-full bg-brand-accent text-white py-3 rounded-xl font-black text-xs flex items-center justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform shadow-xl uppercase italic">
                     <Plus size={16} /> Use this style
                  </button>
               </div>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                 <div>
                    <h3 className="text-lg font-black tracking-tight group-hover:text-brand-accent transition-colors">{item.name}</h3>
                    <p className="text-brand-dim font-bold text-xs">by @{item.creator}</p>
                 </div>
                 <button className="text-brand-dim hover:text-white">
                    <MoreHorizontal size={24} />
                 </button>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-brand-border">
                 <div className="flex items-center gap-4">
                    <button className="flex items-center gap-1.5 text-brand-dim hover:text-red-500 font-bold group/btn transition-colors">
                       <Heart size={18} className="group-hover/btn:fill-current" />
                       <span className="text-[10px] font-black">{item.likes}</span>
                    </button>
                    <button className="flex items-center gap-1.5 text-brand-dim hover:text-brand-accent font-bold transition-colors">
                       <MessageCircle size={18} />
                       <span className="text-[10px] font-black">{(item.likes/10).toFixed(0)}</span>
                    </button>
                 </div>
                 <button className="text-brand-dim hover:text-brand-accent p-2 transition-colors">
                    <Share2 size={18} />
                 </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 text-center">
         <button className="bg-brand-sidebar border border-brand-border text-white px-12 py-5 rounded-2xl font-black text-xl hover:border-brand-accent transition-all uppercase italic tracking-tighter">
            Load More Creations
         </button>
      </div>
    </div>
  );
}
