import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, 
  Upload, 
  Sparkles, 
  Smartphone, 
  Clapperboard, 
  Send, 
  CheckCircle2, 
  ArrowLeft,
  Loader2,
  Trophy,
  Sun,
  Maximize,
  TrendingUp,
  Calendar,
  Instagram,
  Music,
  Hash,
  BrainCircuit,
  Eye,
  Globe
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { analyzeMediaContent, generateSocialContent } from '../lib/ai';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export const MediaHub = () => {
  const { user } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisData, setAnalysisData] = useState<any>(null);
  const [generatedContent, setGeneratedContent] = useState<any>(null);
  const [selectedFormat, setSelectedFormat] = useState<'REEL' | 'STORY' | 'POST' | 'TIKTOK' | 'SHORTS' | null>(null);
  const [tone, setTone] = useState('Professional & Luxurious');
  const [language, setLanguage] = useState('English');
  const [isScheduling, setIsScheduling] = useState(false);
  const [scheduledTime, setScheduledTime] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const TONES = ['Professional & Luxurious', 'Playful & Energetic', 'Bold & Direct', 'Educational & Helpful'];
  const LANGUAGES = ['English', 'Spanish', 'French', 'German', 'Japanese'];

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        startAnalysis(reader.result as string, selectedFile.type);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const startAnalysis = async (data: string, type: string) => {
    setIsAnalyzing(true);
    setGeneratedContent(null);
    setAnalysisData(null);
    
    // Artificial delay for cinematic feel
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const result = await analyzeMediaContent(data, type);
    if (result) {
      try {
        const parsedData = JSON.parse(result);
        setAnalysisData(parsedData);

        // Persistent Protocol: Save to Supabase if user is authenticated
        if (user) {
          await supabase.from('media_analyses').insert({
            user_id: user.id,
            category: parsedData.category,
            quality_score: parsedData.quality_score,
            lighting_status: parsedData.lighting_status,
            highlights: parsedData.vertical_highlights,
            enhancement_tips: parsedData.enhancement_tips,
            viral_style: parsedData.viral_style,
            summary: parsedData.brief_summary,
            image_url: data // Storing the base64 for now, usually you'd upload to storage
          });
        }
      } catch (e) {
        console.error("Analysis Parse/Save Error", result);
      }
    }
    setIsAnalyzing(false);
  };

  const generateFormat = async (format: 'REEL' | 'STORY' | 'POST' | 'TIKTOK' | 'SHORTS') => {
    if (!analysisData) return;
    setSelectedFormat(format);
    setIsScheduling(false);
    const content = await generateSocialContent(analysisData.brief_summary || JSON.stringify(analysisData), format, { tone, language, count: 3 });
    if (content) {
      try {
        setGeneratedContent(JSON.parse(content));
      } catch (e) {
        console.error("Parse Error", content);
      }
    }
  };

  return (
    <div className="min-h-screen bg-space-blue pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <Link 
          to="/dashboard" 
          className="inline-flex items-center gap-2 text-white/40 hover:text-neon-cyan transition-colors mb-12 font-display text-xs font-bold uppercase tracking-widest"
        >
          <ArrowLeft size={16} />
          Back to Command
        </Link>

        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 glass-cyan rounded-lg flex items-center justify-center text-neon-cyan">
                <Smartphone size={16} />
              </div>
              <span className="font-display text-[10px] font-bold text-neon-cyan uppercase tracking-[0.4em] italic">Media Intelligence v2</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white tracking-tighter uppercase italic leading-none">
              Content <span className="text-gradient">Engine</span>
            </h1>
          </div>

          <div className="flex gap-4">
            <div className="space-y-2">
              <p className="text-[8px] font-black text-white/20 uppercase tracking-widest text-right">Brand Tone</p>
              <select 
                value={tone} 
                onChange={(e) => setTone(e.target.value)}
                className="glass border-white/10 text-white/60 text-[10px] font-black uppercase tracking-widest px-4 py-3 rounded-xl focus:outline-none focus:border-neon-cyan/50"
              >
                {TONES.map(t => <option key={t} value={t} className="bg-space-blue">{t}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <p className="text-[8px] font-black text-white/20 uppercase tracking-widest text-right">Language</p>
              <select 
                value={language} 
                onChange={(e) => setLanguage(e.target.value)}
                className="glass border-white/10 text-white/60 text-[10px] font-black uppercase tracking-widest px-4 py-3 rounded-xl focus:outline-none focus:border-neon-cyan/50"
              >
                {LANGUAGES.map(l => <option key={l} value={l} className="bg-space-blue">{l}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Column: Input & Analysis */}
          <div className="lg:col-span-5 space-y-8">
            <motion.div 
              className={`relative aspect-square rounded-[60px] glass border-2 border-dashed transition-all overflow-hidden flex items-center justify-center cursor-pointer ${preview ? 'border-neon-cyan/30' : 'border-white/10 hover:border-neon-cyan/20'}`}
              whileHover={{ scale: 1.01 }}
              onClick={() => !preview && fileInputRef.current?.click()}
            >
              {preview ? (
                <img src={preview} alt="Work Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center px-10">
                  <div className="w-20 h-20 glass-cyan rounded-3xl flex items-center justify-center text-neon-cyan mx-auto mb-6 shadow-[0_0_40px_rgba(0,240,255,0.2)]">
                    <Camera size={32} />
                  </div>
                  <p className="text-white font-display font-bold uppercase italic tracking-widest mb-2">Capture Matrix</p>
                  <p className="text-white/30 text-[10px] font-black uppercase tracking-[0.2em]">Neural Engine Standby</p>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*,video/*"
                onChange={handleFileChange}
              />
            </motion.div>

            {analysisData && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Vision Scoreboard */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass p-6 rounded-[40px] border-white/5 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-linear-to-br from-neon-cyan/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-[8px] font-black text-white/20 uppercase tracking-widest italic">Quality Index</p>
                      <Trophy size={14} className="text-neon-cyan" />
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-black text-white italic">{analysisData.quality_score}</span>
                      <span className="text-[10px] font-black text-white/20 uppercase">/100</span>
                    </div>
                  </div>

                  <div className="glass p-6 rounded-[40px] border-white/5 group">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-[8px] font-black text-white/20 uppercase tracking-widest italic">Luminance</p>
                      <Sun size={14} className="text-yellow-400" />
                    </div>
                    <p className="text-lg font-bold text-white uppercase italic tracking-tight">{analysisData.lighting_status}</p>
                  </div>
                </div>

                {/* Vertical Highlights & Branding */}
                <div className="glass p-8 rounded-[50px] border-neon-cyan/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-6 opacity-10">
                    <BrainCircuit size={40} className="text-neon-cyan" />
                  </div>
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-6 h-6 glass-cyan rounded-lg flex items-center justify-center text-neon-cyan">
                      <CheckCircle2 size={12} />
                    </div>
                    <p className="text-[10px] font-black text-neon-cyan uppercase tracking-widest">Neural Highlights</p>
                  </div>
                  <div className="space-y-2 mb-6">
                    {analysisData.vertical_highlights?.map((h: string, i: number) => (
                      <div key={i} className="flex items-center gap-3 text-white/80 text-xs font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan/40" />
                        {h}
                      </div>
                    ))}
                  </div>
                  <div className="p-4 glass rounded-2xl border-white/5">
                    <p className="text-[8px] font-black text-white/30 uppercase tracking-widest mb-1">Viral Aesthetic</p>
                    <p className="text-white font-bold italic tracking-tight uppercase">{analysisData.viral_style}</p>
                  </div>
                </div>

                {/* AI Processing Tips */}
                <div className="glass p-8 rounded-[50px] border-electric-purple/20">
                  <div className="flex items-center gap-2 mb-4">
                    <Maximize size={16} className="text-electric-purple" />
                    <p className="text-[10px] font-black text-white/40 uppercase tracking-widest italic">Frame Optimization</p>
                  </div>
                  <p className="text-white/60 text-xs leading-relaxed italic mb-4">"{analysisData.cropping_guide}"</p>
                  <div className="flex flex-wrap gap-2">
                    {analysisData.enhancement_tips?.map((t: string, i: number) => (
                      <span key={i} className="px-3 py-1 glass border-white/5 rounded-full text-[8px] font-black text-white/40 uppercase">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right Column: Deployment Options */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <p className="text-white/30 text-[10px] font-black uppercase tracking-[0.4em] italic">Select Deployment Platform</p>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {[
                  { id: 'REEL', icon: <Instagram size={18} />, label: 'Instagram' },
                  { id: 'TIKTOK', icon: <Clapperboard size={18} />, label: 'TikTok' },
                  { id: 'SMART_PROFILE', icon: <Globe size={18} />, label: 'Profile' },
                  { id: 'STORY', icon: <Smartphone size={18} />, label: 'Story' },
                  { id: 'SHORTS', icon: <Send size={18} />, label: 'Shorts' },
                  { id: 'POST', icon: <Hash size={18} />, label: 'Post' }
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => generateFormat(type.id as any)}
                    disabled={!analysis || isAnalyzing}
                    className={`flex flex-col items-center gap-2 p-6 rounded-3xl glass transition-all border disabled:opacity-30 ${selectedFormat === type.id ? 'border-neon-cyan bg-neon-cyan/10 scale-105' : 'border-white/5 hover:border-white/20'}`}
                  >
                    <div className={`${selectedFormat === type.id ? 'text-neon-cyan' : 'text-white/40'}`}>
                      {type.icon}
                    </div>
                    <span className={`text-[8px] font-bold uppercase tracking-widest ${selectedFormat === type.id ? 'text-neon-cyan' : 'text-white/40'}`}>
                      {type.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {isAnalyzing && (
              <div className="flex flex-col items-center justify-center p-20 glass rounded-[60px] border-white/5 space-y-4">
                <Loader2 size={48} className="text-neon-cyan animate-spin" />
                <p className="text-white/30 text-[10px] font-black uppercase tracking-[0.3em] italic">Generating Variations...</p>
              </div>
            )}

            {generatedContent && !isAnalyzing && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-8"
              >
                {/* Variant List */}
                <div className="glass p-10 rounded-[60px] border-electric-purple/30 bg-electric-purple/5 space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 glass rounded-xl flex items-center justify-center text-electric-purple">
                        <Sparkles size={20} />
                      </div>
                      <h3 className="font-display text-xl font-bold text-white uppercase italic tracking-tight">AI Variations</h3>
                    </div>
                    <button 
                      onClick={() => generateFormat(selectedFormat!)}
                      className="text-white/30 hover:text-white transition-colors flex items-center gap-2 text-[8px] font-black uppercase tracking-widest"
                    >
                      <Zap size={10} /> AI Rewrite
                    </button>
                  </div>

                  <div className="space-y-6">
                    {generatedContent.variations?.map((variant: string, i: number) => (
                      <div key={i} className="p-6 glass border-white/5 rounded-3xl hover:border-neon-cyan/30 transition-all group/var cursor-pointer relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-0 group-hover/var:opacity-100 transition-opacity">
                          <CheckCircle2 size={16} className="text-neon-cyan" />
                        </div>
                        <p className="text-white/80 text-sm leading-relaxed italic">"{variant}"</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-6 glass-cyan/5 rounded-3xl border border-neon-cyan/10">
                      <p className="text-[8px] font-black text-neon-cyan uppercase tracking-widest mb-2">Social Tags</p>
                      <p className="text-neon-cyan/60 text-[10px] leading-relaxed italic">{generatedContent.hashtags?.join(' #')}</p>
                    </div>
                    <div className="p-6 glass-white/5 rounded-3xl border border-white/10">
                      <p className="text-[8px] font-black text-white/40 uppercase tracking-widest mb-2">Optimal Window</p>
                      <p className="text-white font-display font-bold text-lg italic">{generatedContent.best_posting_time || "4:00 PM - 6:00 PM"}</p>
                    </div>
                  </div>
                </div>

                {/* Strategy Card */}
                <div className="glass p-10 rounded-[60px] border-white/5 space-y-6">
                  <div className="flex items-center gap-3">
                    <TrendingUp size={16} className="text-neon-cyan" />
                    <p className="text-[10px] font-black text-white/40 uppercase tracking-widest italic">Growth Strategy</p>
                  </div>
                  <p className="text-white/60 text-xs italic leading-relaxed">{generatedContent.strategy}</p>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => setIsScheduling(!isScheduling)}
                    className="py-6 rounded-3xl glass border-white/10 text-white font-display font-bold uppercase tracking-[0.2em] italic hover:border-neon-cyan/50 transition-all flex items-center justify-center gap-3"
                  >
                    <Calendar size={18} />
                    {isScheduling ? "Cancel" : "Schedule"}
                  </button>
                  <button className="py-6 rounded-3xl bg-white text-space-blue font-display font-bold uppercase tracking-[0.2em] italic shadow-[0_0_50px_rgba(255,255,255,0.1)] hover:scale-[1.02] transition-transform flex items-center justify-center gap-3">
                    <Send size={18} />
                    Deploy Now
                  </button>
                </div>

                {isScheduling && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="p-10 glass rounded-[60px] border-neon-cyan/30 bg-neon-cyan/5 space-y-6 overflow-hidden"
                  >
                    <p className="text-[10px] font-black text-neon-cyan uppercase tracking-widest text-center">Select Sync Time</p>
                    <input 
                      type="datetime-local" 
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="w-full bg-transparent border border-neon-cyan/20 rounded-2xl p-4 text-white text-sm font-display focus:outline-none focus:border-neon-cyan"
                    />
                    <button className="w-full py-4 bg-neon-cyan text-space-blue rounded-2xl font-black text-[10px] uppercase tracking-widest">
                      Confirm Schedule
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
