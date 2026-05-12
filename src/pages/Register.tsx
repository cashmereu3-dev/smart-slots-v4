import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Loader2, 
  Sparkles, 
  CreditCard, 
  Lock,
  Zap,
  ShieldCheck,
  Cpu
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import ThreeScene from '../components/ThreeScene';
import { supabase } from '../lib/supabase';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    businessName: '',
    email: '',
    phone: '',
    slug: '',
    cardNumber: '',
    expiry: '',
    cvc: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Save registration intent to local storage to be processed after email verification
    localStorage.setItem('pending_registration', JSON.stringify({
      businessName: formData.businessName,
      slug: formData.slug,
      phone: formData.phone
    }));

    const { error: signUpError } = await supabase.auth.signInWithOtp({
      email: formData.email,
      options: {
        emailRedirectTo: window.location.origin + '/complete-signup',
      },
    });

    if (signUpError) {
      setError(signUpError.message);
      setIsLoading(false);
    } else {
      setIsLoading(false);
      setIsSubmitted(true);
    }
  };

  const handleBusinessNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    const slug = name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
    setFormData({ ...formData, businessName: name, slug });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <ThreeScene />
        </div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass p-16 rounded-[60px] shadow-2xl text-center border-white/5 relative z-10"
        >
          <div className="w-24 h-24 glass-cyan text-neon-cyan rounded-[32px] flex items-center justify-center mx-auto mb-10 rotate-12 shadow-[0_0_50px_rgba(0,240,255,0.3)] border border-neon-cyan/20">
            <CheckCircle2 size={48} strokeWidth={3} />
          </div>
          <h2 className="text-4xl font-black text-white mb-6 uppercase italic tracking-tighter">Node Activated</h2>
          <p className="text-white/40 mb-12 leading-relaxed font-medium">
            Authorization successful ($1 hold). Your professional portal is online. Check your email for authentication briefing.
          </p>
          <button 
            onClick={() => navigate('/dashboard')}
            className="btn-magnetic w-full bg-neon-cyan text-space-blue font-black py-6 rounded-3xl hover:bg-white transition-all uppercase tracking-[0.2em] text-[10px] italic"
          >
            Access Terminal
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <ThreeScene />
      </div>
      
      <div className="max-w-[1440px] mx-auto px-8 py-20 lg:grid lg:grid-cols-2 gap-24 items-center relative z-10">
        <div className="relative">
          <Link to="/" className="inline-flex items-center gap-3 text-white/30 hover:text-neon-cyan transition-colors mb-20 group uppercase font-black text-[10px] tracking-[0.4em] italic">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Home.return
          </Link>
          
          <h1 className="font-display text-6xl md:text-8xl font-bold tracking-tighter text-white mb-12 leading-[0.85] uppercase italic">
            Synchronize <br/>
            <span className="text-gradient">Professional</span> <br />
            Legacy.
          </h1>
          
          <div className="space-y-10 mb-20 max-w-md">
            <div className="flex gap-6 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-[18px] glass text-neon-cyan flex items-center justify-center border border-white/5 group-hover:glass-cyan transition-all">
                <Zap size={24} fill="currentColor" />
              </div>
              <div>
                <h4 className="font-display font-bold text-xl tracking-tighter uppercase italic mb-1">Commission Kill</h4>
                <p className="text-white/30 text-sm font-medium">We never intercept your flow. Revenue remains 100% peer-to-peer.</p>
              </div>
            </div>
            <div className="flex gap-6 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-[18px] glass text-electric-purple flex items-center justify-center border border-white/5 group-hover:bg-electric-purple/10 transition-all">
                <CreditCard size={24} fill="currentColor" />
              </div>
              <div>
                <h4 className="font-display font-bold text-xl tracking-tighter uppercase italic mb-1">Atomic Auth</h4>
                <p className="text-white/30 text-sm font-medium">$1 symbolic verification. Professional infrastructure deployed instantly.</p>
              </div>
            </div>
          </div>

          <div className="p-10 glass rounded-[50px] border border-white/5 relative overflow-hidden group">
            <p className="font-display text-white/60 font-bold italic text-lg leading-relaxed relative z-10 uppercase tracking-tight">
              "NEVER SEEN A SYSTEM THIS FLUID. SAVED OUR STUDIO $2,400 IN PROTOCOL FEES DURING THE FIRST CYCLE."
            </p>
            <p className="text-neon-cyan font-display font-bold mt-6 tracking-[0.4em] text-[10px] uppercase relative z-10 italic">— VECTOR, FOUNDER OF THE SYNTAX STUDIO</p>
            <Sparkles size={120} className="absolute -bottom-10 -right-10 text-white/[0.02] group-hover:scale-110 transition-transform duration-1000" />
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="glass p-10 md:p-16 rounded-[70px] border-white/5 relative overflow-hidden shadow-[0_0_80px_rgba(0,240,255,0.05)]"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-neon-cyan/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />

          <div className="flex items-center justify-between mb-12 relative z-10">
            <div className="flex items-center gap-3 text-neon-cyan font-black text-[10px] tracking-[0.4em] uppercase italic">
              <Cpu size={14} />
              <span>Registry Module</span>
            </div>
            <div className="flex items-center gap-2 text-white/10 text-[10px] font-black uppercase tracking-widest italic">
              <Lock size={12} />
              Quantum Encrypted
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
            {error && (
              <div className="p-4 rounded-3xl bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] uppercase font-black tracking-widest italic animate-shake">
                {error}
              </div>
            )}
            <div className="space-y-4">
              <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.5em] ml-6 italic">Brand Identifier</label>
              <input 
                required
                type="text" 
                placeholder="STUDIO_NAME"
                className="w-full px-8 py-6 rounded-[32px] glass border-white/5 focus:border-neon-cyan/30 focus:glass-cyan outline-none transition-all text-xl font-black tracking-tight uppercase italic text-white placeholder:text-white/10"
                value={formData.businessName}
                onChange={handleBusinessNameChange}
              />
              <div className="flex items-center gap-2 px-6 text-[9px] text-white/20 font-black uppercase tracking-[0.2em] italic">
                <span>smart-slots.io/</span>
                <span className="text-neon-cyan">{formData.slug || 'slug'}</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.5em] ml-6 italic">Node Email</label>
                <input 
                  required
                  type="email" 
                  placeholder="u@smart-slots.io"
                  className="w-full px-8 py-5 rounded-[28px] glass border-white/5 focus:border-neon-cyan/30 outline-none transition-all font-black text-sm tracking-widest uppercase italic text-white placeholder:text-white/10"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="space-y-4">
                <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.5em] ml-6 italic">Comms Link</label>
                <input 
                  type="tel" 
                  placeholder="+T.EL"
                  className="w-full px-8 py-5 rounded-[28px] glass border-white/5 focus:border-neon-cyan/30 outline-none transition-all font-black text-sm tracking-widest uppercase italic text-white placeholder:text-white/10"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="pt-6 space-y-6">
              <label className="text-[9px] font-black text-white/20 uppercase tracking-[0.5em] block ml-6 italic">Auth Method</label>
              <div className="glass rounded-[40px] border-white/5 p-8 space-y-6">
                <div className="relative">
                  <CreditCard className="absolute left-6 top-1/2 -translate-y-1/2 text-white/10" size={24} />
                  <input 
                    required
                    type="text" 
                    placeholder="CAR_D_NODE"
                    className="w-full pl-16 pr-6 py-4 bg-transparent border-b border-white/10 focus:border-neon-cyan outline-none transition-all font-black tracking-[0.3em] text-lg text-white"
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value.replace(/\D/g, '').substring(0, 16) })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-10">
                  <input 
                    required
                    type="text" 
                    placeholder="MM / YY"
                    className="w-full px-6 py-4 bg-transparent border-b border-white/10 focus:border-neon-cyan outline-none transition-all font-black tracking-[0.4em] text-xs text-white"
                    value={formData.expiry}
                    onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                  />
                  <input 
                    required
                    type="text" 
                    placeholder="SEC_CODE"
                    className="w-full px-6 py-4 bg-transparent border-b border-white/10 focus:border-neon-cyan outline-none transition-all font-black tracking-[0.4em] text-xs text-white"
                    value={formData.cvc}
                    onChange={(e) => setFormData({ ...formData, cvc: e.target.value.substring(0, 4) })}
                  />
                </div>
              </div>
              
              <div className="flex items-start gap-5 p-6 glass rounded-[32px] border-white/5">
                <input 
                  required
                  type="checkbox" 
                  id="renewal-agree"
                  className="mt-1 w-6 h-6 rounded-lg border-white/10 bg-white/5 text-neon-cyan focus:ring-neon-cyan checked:bg-neon-cyan transition-all cursor-pointer"
                />
                <label htmlFor="renewal-agree" className="text-[9px] text-white/30 font-black uppercase tracking-[0.2em] leading-loose cursor-pointer italic">
                  I accept standard transition to professional tier on Day 7. Protocol rate: <span className="text-neon-cyan underline font-black">29.00 CRED/MO</span>.
                </label>
              </div>
            </div>

            <button 
              disabled={isLoading}
              className="btn-magnetic w-full bg-neon-cyan text-space-blue font-black py-7 rounded-[32px] text-[10px] uppercase tracking-[0.5em] hover:bg-white active:scale-[0.98] transition-all disabled:opacity-20 shadow-[0_0_60px_rgba(0,240,255,0.2)] flex items-center justify-center gap-4 italic"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  SYNCING...
                </>
              ) : (
                "Initialize Smart Slots"
              )}
            </button>
            
            <p className="text-[8px] text-center text-white/10 leading-relaxed font-black uppercase tracking-[0.3em] px-4 italic">
              Quantum Secure Auth via Smart Slots Node. Atomic Refund Protocol Enabled.
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
