import React, { useState, useRef, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Upload, Sparkles, Wand2, Mic, Play, Square, 
  RotateCcw, Download, Share2, Info, Crown,
  ArrowRight, Check, X, Film, Volume2, Maximize,
  Video, Users, Music, Search
} from 'lucide-react';
import { cn, fileToBase64 } from '../lib/utils';
import { CARTOON_STYLES, cartoonifyImage, generateVoiceoverScript } from '../lib/gemini';
import confetti from 'canvas-confetti';

type Step = 'upload' | 'style' | 'voice' | 'music' | 'export';

const MUSIC_LIBRARY = [
  { id: '1', title: 'Summer Vibes', artist: 'Zion Kids', genre: 'Pop' },
  { id: '2', title: 'Neon Nights', artist: 'K-Star', genre: 'Synthwave' },
  { id: '3', title: 'Deep Dreams', artist: 'Lofi Girl', genre: 'Lofi' },
  { id: '4', title: 'Urban Legend', artist: 'Flow Master', genre: 'Hip-Hop' },
  { id: '5', title: 'Tropical Rain', artist: 'Island Echo', genre: 'Reggae' },
  { id: '6', title: 'Power Surge', artist: 'Circuit Breaker', genre: 'EDM' },
  { id: '7', title: 'Silent Forest', artist: 'Nature Soul', genre: 'Ambient' },
  { id: '8', title: 'Midnight City', artist: 'Night Owl', genre: 'Chill' },
];

interface CartoonifyViewProps {
  onComplete?: () => void;
}

export const CartoonifyView: React.FC<CartoonifyViewProps> = ({ onComplete }) => {
  const [step, setStep] = useState<Step>('upload');
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState(CARTOON_STYLES[0]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [script, setScript] = useState<string>("");
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [selectedMusic, setSelectedMusic] = useState(MUSIC_LIBRARY[0]);
  const [searchTerm, setSearchTerm] = useState("");
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // dropzone
  const [selectedFormat, setSelectedFormat] = useState<'mp4' | 'gif' | 'png'>('mp4');

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': [] },
    maxFiles: 1,
    multiple: false,
    onDrop: (async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      const base64 = await fileToBase64(file);
      setOriginalImage(`data:${file.type};base64,${base64}`);
      setStep('style');
    })
  } as any);

  const handleTransform = async () => {
    if (!originalImage) return;
    setIsProcessing(true);
    try {
      const base64 = originalImage.split(',')[1];
      const result = await cartoonifyImage(base64, selectedStyle.prompt);
      setProcessedImage(result);
      
      // Generate script simultaneously
      const voiceScript = await generateVoiceoverScript(base64, selectedStyle.name);
      setScript(voiceScript);
      
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF6B6B', '#4ECDC4', '#FFE66D']
      });
      
      setStep('voice');
    } catch (err) {
      alert("Oops! Something went wrong with the AI transformation. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        setAudioUrl(URL.createObjectURL(audioBlob));
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (err) {
      alert("Microphone access is required for voiceovers.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const reset = () => {
    setStep('upload');
    setOriginalImage(null);
    setProcessedImage(null);
    setAudioUrl(null);
    setScript("");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Progress Stepper */}
      <div className="mb-12 flex justify-between items-center max-w-md mx-auto relative">
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-brand-border -translate-y-1/2 z-0" />
        {['upload', 'style', 'voice', 'export'].map((s, i) => {
          const isActive = step === s;
          const isDone = ['upload', 'style', 'voice', 'export'].indexOf(step) > i;
          return (
            <div key={s} className="relative z-10 flex flex-col items-center gap-2">
              <div 
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all border-4",
                  isActive ? "bg-brand-accent border-brand-accent text-white scale-110 shadow-lg" : 
                  isDone ? "bg-brand-accent/50 border-brand-accent/50 text-white" : "bg-brand-sidebar border-brand-border text-brand-dim"
                )}
              >
                {isDone ? <Check size={18} /> : i + 1}
              </div>
              <span className={cn("text-[10px] font-black uppercase tracking-[0.2em]", isActive ? "text-brand-accent" : "text-brand-dim")}>
                {s}
              </span>
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {step === 'upload' && (
          <motion.div
            key="upload"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-brand-sidebar p-2 rounded-[2.5rem] border border-brand-border"
          >
            <div 
              {...getRootProps()} 
              className={cn(
                "border-4 border-dashed rounded-[2rem] p-20 flex flex-col items-center justify-center transition-all cursor-pointer",
                isDragActive ? "border-brand-accent bg-brand-accent/10 scale-[0.99]" : "border-brand-border bg-brand-bg hover:border-brand-accent/50"
              )}
            >
              <input {...getInputProps()} />
              <div className="w-24 h-24 bg-brand-card rounded-3xl flex items-center justify-center text-brand-accent shadow-xl mb-6">
                <Upload size={48} />
              </div>
              <h2 className="text-3xl font-black mb-2">Upload Photo</h2>
              <p className="text-brand-dim font-medium mb-8">Drag & drop or click to toonify (JPG, PNG)</p>
              
              <div className="flex gap-4">
                <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-dim bg-brand-sidebar px-4 py-2 rounded-xl border border-brand-border">
                  <Check size={12} /> Secure
                </span>
                <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-dim bg-brand-sidebar px-4 py-2 rounded-xl border border-brand-border">
                  <Sparkles size={12} /> AI Gen
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'style' && (
          <motion.div
            key="style"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <div className="bg-brand-sidebar p-6 rounded-[2.5rem] border border-brand-border">
              <h3 className="text-sm font-black text-brand-dim uppercase tracking-widest mb-4 flex items-center gap-2">
                <Info size={14} className="text-brand-accent" />
                Original Photo
              </h3>
              <div className="aspect-square rounded-[2rem] overflow-hidden bg-brand-bg border-4 border-brand-card shadow-inner">
                {originalImage && <img src={originalImage} alt="original" className="w-full h-full object-cover" />}
              </div>
              <button 
                onClick={() => setStep('upload')}
                className="mt-6 flex items-center gap-2 text-brand-dim font-bold hover:text-white transition-colors text-xs"
              >
                <RotateCcw size={14} /> Change Photo
              </button>
            </div>

            <div className="flex flex-col gap-6">
              <div className="bg-brand-sidebar p-8 rounded-[2.5rem] border border-brand-border flex-grow">
                <h2 className="text-xl font-black uppercase italic mb-6 tracking-tighter">Cartoon Style</h2>
                <div className="grid grid-cols-2 gap-3">
                  {CARTOON_STYLES.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setSelectedStyle(style)}
                      className={cn(
                        "p-4 rounded-2xl border-2 text-center transition-all flex flex-col items-center justify-center gap-2 group relative h-32",
                        selectedStyle.id === style.id ? "border-brand-accent bg-brand-accent/10" : "border-brand-border bg-brand-card hover:border-brand-dim"
                      )}
                    >
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center font-black transition-colors",
                        selectedStyle.id === style.id ? "bg-brand-accent text-white" : "bg-brand-bg text-brand-dim group-hover:text-white"
                      )}>
                        {style.name[0]}
                      </div>
                      <p className={cn("text-[10px] font-black uppercase tracking-widest", selectedStyle.id === style.id ? "text-white" : "text-brand-dim group-hover:text-white")}>
                        {style.name}
                      </p>
                      {style.premium && (
                        <div className="absolute top-2 right-2 flex gap-1">
                          <Crown size={12} className="text-brand-gold" />
                          <span className="text-[8px] font-black text-brand-gold uppercase">Pro</span>
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                <div className="mt-8">
                  <button
                    disabled={isProcessing}
                    onClick={handleTransform}
                    className={cn(
                      "w-full py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all uppercase italic",
                      isProcessing ? "bg-brand-card text-brand-dim cursor-not-allowed" : "bg-brand-accent text-white shadow-xl hover:brightness-110 active:scale-95"
                    )}
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
                        Toonifying
                      </>
                    ) : (
                      <>
                        <Wand2 size={20} />
                        Transform Character
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'voice' && (
          <motion.div
            key="voice"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col gap-8 max-w-2xl mx-auto"
          >
            <div className="bg-brand-sidebar p-8 rounded-[3rem] border border-brand-border text-center">
              <div className="relative w-48 h-48 mx-auto mb-8">
                <div className="absolute inset-0 bg-brand-accent/20 rounded-full animate-ping" />
                <div className="relative z-10 w-full h-full rounded-full border-4 border-brand-card shadow-2xl overflow-hidden bg-brand-bg">
                  {processedImage && <img src={processedImage} alt="processed" className="w-full h-full object-cover" />}
                </div>
                {isRecording && (
                   <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-red-500 text-white px-3 py-1 rounded-full text-[10px] font-black animate-pulse uppercase tracking-widest">
                    RECORDING
                   </div>
                )}
              </div>

              <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-2">Voice & Motion</h2>
              <p className="text-brand-dim font-medium mb-6">Record your voice to sync movements.</p>

              <div className="bg-brand-card p-6 rounded-2xl border-2 border-dashed border-brand-accent/30 mb-8 relative">
                <div className="absolute -top-3 left-4 bg-brand-accent text-white px-3 py-1 rounded-full text-[8px] font-black tracking-widest uppercase">Script</div>
                <p className="text-lg font-bold text-white/90 leading-relaxed italic">"{script}"</p>
              </div>

              <div className="flex flex-col items-center gap-4">
                <button
                  onClick={isRecording ? stopRecording : startRecording}
                  className={cn(
                    "w-24 h-24 rounded-full flex items-center justify-center transition-all shadow-xl bg-brand-card",
                    isRecording ? "border-brand-accent shadow-[0_0_20px_rgba(139,92,246,0.5)]" : "border-brand-border"
                  )}
                  style={{ borderWidth: '4px' }}
                >
                  <div className={cn(
                    "w-16 h-16 rounded-full flex items-center justify-center transition-all",
                    isRecording ? "bg-red-500 scale-90" : "bg-brand-accent hover:scale-105"
                  )}>
                    {isRecording ? <Square size={24} className="text-white fill-white" /> : <Mic size={32} className="text-white" />}
                  </div>
                </button>
                <div className="flex items-center gap-2 font-black text-brand-dim tabular-nums">
                  <div className={cn("w-2 h-2 rounded-full", isRecording ? "bg-red-500" : "bg-brand-border")} />
                  {isRecording ? `00:${recordingTime.toString().padStart(2, '0')}` : "Tap to Speak"}
                </div>
              </div>

              {audioUrl && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 p-4 bg-brand-card rounded-2xl border border-brand-border flex items-center gap-4"
                >
                  <div className="w-10 h-10 bg-brand-sidebar rounded-xl flex items-center justify-center text-brand-accent">
                    <Volume2 size={20} />
                  </div>
                  <div className="flex-grow text-left">
                    <p className="text-xs font-black uppercase text-brand-dim">Audio Track Ready</p>
                    <audio src={audioUrl} controls className="h-6 w-full mt-1 opacity-50 contrast-125" />
                  </div>
                  <button 
                    onClick={() => {
                      setStep('music');
                    }}
                    className="bg-brand-accent text-white p-3 rounded-xl shadow-lg hover:scale-110 transition-transform"
                  >
                    <ArrowRight size={20} />
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {step === 'music' && (
          <motion.div
            key="music"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-4">Add Background Music</h2>
              <p className="text-brand-dim font-medium max-w-lg mx-auto">
                Select a high-energy track or a chill vibe from our verified artists to make your video pop.
              </p>
            </div>

            <div className="bg-brand-sidebar border border-brand-border rounded-[3rem] p-8">
              <div className="relative mb-8">
                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dim" />
                <input 
                  type="text"
                  placeholder="Search artists, titles or genres..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-brand-bg border border-brand-border rounded-2xl py-4 pl-12 pr-4 text-white font-bold focus:border-brand-accent outline-none transition-all"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {MUSIC_LIBRARY.filter(m => 
                  m.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                  m.artist.toLowerCase().includes(searchTerm.toLowerCase())
                ).map(music => (
                  <button
                    key={music.id}
                    onClick={() => setSelectedMusic(music)}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-2xl border transition-all text-left",
                      selectedMusic.id === music.id 
                        ? "bg-brand-accent/10 border-brand-accent shadow-lg" 
                        : "bg-brand-card border-brand-border hover:border-brand-dim"
                    )}
                  >
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
                      selectedMusic.id === music.id ? "bg-brand-accent text-white" : "bg-brand-sidebar text-brand-dim"
                    )}>
                      <Music size={24} />
                    </div>
                    <div className="flex-grow">
                      <p className="font-black text-sm uppercase tracking-tight">{music.title}</p>
                      <p className="text-[10px] font-bold text-brand-dim uppercase tracking-widest">{music.artist}</p>
                    </div>
                    {selectedMusic.id === music.id && (
                      <div className="bg-brand-accent text-white p-1.5 rounded-full">
                        <Check size={12} strokeWidth={4} />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-10 flex justify-center">
                <button
                  onClick={() => {
                    setStep('export');
                    onComplete?.();
                  }}
                  className="bg-brand-accent text-white px-12 py-5 rounded-2xl font-black text-xl shadow-xl hover:brightness-110 active:scale-95 transition-all flex items-center gap-3 uppercase italic"
                >
                  <Sparkles size={24} />
                  Finish Output
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'export' && (
          <motion.div
            key="export"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
             <div className="bg-brand-sidebar p-8 rounded-[3rem] border border-brand-border relative overflow-hidden flex flex-col items-center justify-center">
                {/* Custom Template Style Preview */}
                <motion.div 
                  className="relative z-10 w-full aspect-[9/16] max-h-[500px] bg-brand-bg rounded-3xl border border-brand-border overflow-hidden shadow-2xl flex flex-col items-center justify-center"
                  style={{ backgroundImage: 'radial-gradient(circle at center, #1C1C1E 1px, transparent 1px)', backgroundSize: '16px 16px' }}
                >
                   <motion.img 
                      src={processedImage || ""} 
                      alt="result" 
                      className="absolute inset-0 w-full h-full object-contain"
                      animate={{ 
                        y: [-10, 10, -10],
                        rotate: [-1, 1, -1]
                      }}
                      transition={{ 
                        duration: 3, repeat: Infinity, ease: "easeInOut"
                      }}
                   />

                   {/* Template Badges */}
                   <div className="absolute top-4 left-4 flex gap-2">
                       <div className="bg-black/60 backdrop-blur-md text-white px-2 py-1 rounded text-[8px] font-black uppercase tracking-widest border border-white/10">1080p HL</div>
                       <div className="bg-brand-accent text-white px-2 py-1 rounded text-[8px] font-black uppercase tracking-widest shadow-lg">PRO Render</div>
                   </div>

                   <div className="absolute top-4 right-4 bg-brand-gold text-black px-2 py-1 rounded text-[8px] font-black uppercase tracking-widest flex items-center gap-1 shadow-lg">
                      <Music size={10} /> {selectedMusic.artist} - {selectedMusic.title}
                   </div>

                   {/* Play Button Overlay */}
                   <div className="absolute inset-0 flex items-center justify-center bg-black/20 group cursor-pointer">
                      <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition-transform">
                        <Play size={24} className="ml-1 fill-white" />
                      </div>
                   </div>

                   <div className="absolute bottom-4 left-4 right-4 bg-brand-card/80 backdrop-blur-md p-3 rounded-2xl border border-brand-border">
                      <div className="flex justify-between items-center">
                        <div className="flex gap-1.5">
                          {[1,2,3,4,5].map(i => <div key={i} className={cn("w-1 h-3 rounded-full bg-brand-accent", i > 3 && "opacity-30")} />)}
                        </div>
                        <span className="text-[10px] font-black text-brand-dim uppercase tracking-tighter">00:04.2</span>
                      </div>
                   </div>
                </motion.div>

                <div className="mt-8 flex flex-col gap-4 w-full">
                   <div className="grid grid-cols-3 gap-2">
                     {(['mp4', 'gif', 'png'] as const).map((fmt) => (
                       <button
                         key={fmt}
                         onClick={() => setSelectedFormat(fmt)}
                         className={cn(
                           "py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all",
                           selectedFormat === fmt 
                             ? "bg-brand-accent text-white border-brand-accent" 
                             : "bg-brand-card text-brand-dim border-brand-border hover:border-brand-dim"
                         )}
                       >
                         {fmt}
                       </button>
                     ))}
                   </div>
                   <div className="flex gap-4">
                      <button className="flex-grow bg-brand-card hover:bg-brand-bg text-brand-dim p-4 rounded-2xl flex flex-col items-center gap-2 border border-brand-border transition-all">
                        <Maximize size={20} />
                        <span className="text-[8px] font-black uppercase tracking-widest">Aspect Ratio</span>
                      </button>
                      <button className="flex-grow bg-brand-accent text-white p-4 rounded-2xl flex flex-col items-center gap-2 shadow-lg hover:brightness-110 active:scale-95 transition-all">
                        <Download size={20} />
                        <span className="text-[8px] font-black uppercase tracking-widest">Export {selectedFormat.toUpperCase()}</span>
                      </button>
                   </div>
                </div>
             </div>

             <div className="flex flex-col gap-6">
                <div className="bg-brand-sidebar p-8 rounded-[3rem] border border-brand-border flex-grow">
                   <h2 className="text-2xl font-black uppercase italic tracking-tighter italic mb-2">Export Complete</h2>
                   <p className="text-brand-dim font-medium mb-8">Ready to share your cartoon to your favorite platforms.</p>

                   <div className="space-y-3">
                      <button className="w-full bg-brand-card border border-brand-border text-white py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:border-brand-accent transition-colors">
                         <Share2 size={20} className="text-brand-accent" />
                         Share to Facebook
                      </button>
                      <button className="w-full bg-brand-card border border-brand-border text-white py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:border-brand-accent transition-colors">
                         <Share2 size={20} className="text-brand-accent" />
                         Share to Instagram
                      </button>
                      <button className="w-full bg-brand-accent text-white py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:brightness-110 transition-colors">
                         <Video size={20} />
                         Post to TikTok
                      </button>
                   </div>

                   <div className="mt-8 p-6 bg-brand-card rounded-3xl border border-brand-border flex items-center gap-4">
                      <div className="w-12 h-12 bg-brand-bg rounded-xl flex items-center justify-center text-brand-accent">
                        <Users size={24} />
                      </div>
                      <div className="flex-grow">
                        <p className="text-sm font-black uppercase tracking-tighter">Post to Gallery</p>
                        <p className="text-[10px] text-brand-dim font-bold uppercase tracking-widest">Share creation link</p>
                      </div>
                      <button className="bg-brand-accent text-white px-5 py-2.5 rounded-xl font-black text-[10px] shadow-lg uppercase">
                        Post
                      </button>
                   </div>
                </div>

                <button 
                  onClick={reset}
                  className="w-full bg-brand-sidebar border-2 border-dashed border-brand-border text-brand-dim py-5 rounded-3xl font-black text-sm flex items-center justify-center gap-3 hover:text-white hover:border-brand-dim transition-all"
                >
                  <RotateCcw size={18} />
                  Start New Creation
                </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
