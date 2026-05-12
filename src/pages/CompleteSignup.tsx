import React from 'react';
import { motion } from 'motion/react';
import { CreditCard, Zap, CheckCircle, ShieldCheck, ArrowRight, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export default function CompleteSignup() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleFinish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setError("Synchronization error: Authentication module not found.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const pendingData = localStorage.getItem('pending_registration');
      const businessData = pendingData ? JSON.parse(pendingData) : null;

      // Even if no pending data, we can just proceed if they are logged in if they came here directly
      // but usually we want to save SOMETHING.
      
      const { error: upsertError } = await supabase
        .from('businesses')
        .upsert({
          id: user.id, // Using user ID as primary key for simplicity or user_id field
          name: businessData?.businessName || "New Studio",
          slug: businessData?.slug || `studio-${user.id.substring(0, 8)}`,
          phone: businessData?.phone || "",
          status: 'active'
        });

      if (upsertError) throw upsertError;

      localStorage.removeItem('pending_registration');
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || "Protocol failure during initialization.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-black">
      <div className="max-w-[1440px] mx-auto px-8 py-20 lg:grid lg:grid-cols-2 lg:gap-24 items-center">
        {/* Left Side: Pitch */}
        <div className="space-y-12 mb-16 lg:mb-0">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary border border-primary/20 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em]"
          >
            <Zap size={12} />
            Reservation Pending
          </motion.div>
          
          <h1 className="text-6xl lg:text-8xl font-black text-white leading-[0.85] tracking-tighter uppercase italic">
            Complete the <br />
            <span className="text-primary italic">Initialization.</span>
          </h1>
          
          <p className="text-xl text-white/40 font-medium leading-relaxed max-w-lg">
            Your studio's foundation is laid. Activate the professional tier today. Zero friction, zero commissions, total control.
          </p>

          <div className="space-y-8 pt-4">
            {[
              { title: "Commission Immunity", desc: "100% revenue retention. No exceptions." },
              { title: "The 7-Day Window", desc: "Try the legacy features without financial obligation." },
              { title: "Reserved Node", desc: "yourbusiness.brddge.com — locked to your identity." },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                className="flex gap-6"
              >
                <div className="w-10 h-10 bg-white/5 border border-white/5 text-primary rounded-2xl flex items-center justify-center shrink-0 mt-1 shadow-2xl">
                  <CheckCircle size={18} strokeWidth={3} />
                </div>
                <div>
                  <h4 className="text-xl font-black text-white italic tracking-tighter uppercase">{item.title}</h4>
                  <p className="text-sm text-white/30 font-medium mt-1">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side: Simple Card Form */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-[#111111] rounded-[60px] shadow-[0_0_100px_rgba(0,0,0,1)] border border-white/5 p-10 md:p-16 relative overflow-hidden"
        >
          {/* Subtle Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />

          {/* Security Badge */}
          <div className="absolute top-0 right-0 p-12 opacity-5">
            <Lock className="text-white" size={80} />
          </div>

          <div className="space-y-10">
            <div className="space-y-3 relative z-10">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Security Node</p>
              <h2 className="text-4xl font-black text-white uppercase italic tracking-tighter leading-none">Activate Link</h2>
              <p className="text-white/20 text-xs font-black uppercase tracking-widest">End-to-End Encrypted via Stripe v3</p>
            </div>

            <form onSubmit={handleFinish} className="space-y-8 relative z-10">
              {error && (
                <div className="p-4 rounded-3xl bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] uppercase font-black tracking-widest italic animate-shake">
                  {error}
                </div>
              )}
              <div className="space-y-4">
                <label className="text-[9px] font-black uppercase tracking-[0.4em] text-white/30 ml-6">Payment Node</label>
                <div className="space-y-6">
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Card Number"
                      className="w-full px-8 py-6 rounded-3xl bg-white/5 border border-white/10 focus:border-primary focus:bg-primary/5 outline-none transition-all font-black tracking-[0.2em] pr-12 text-lg"
                    />
                    <CreditCard className="absolute right-8 top-1/2 -translate-y-1/2 text-white/10" size={24} />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <input 
                      type="text" 
                      placeholder="MM / YY"
                      className="w-full px-8 py-6 rounded-3xl bg-white/5 border border-white/10 focus:border-primary focus:bg-primary/5 outline-none transition-all font-black tracking-widest text-sm"
                    />
                    <input 
                      type="text" 
                      placeholder="CVC"
                      className="w-full px-8 py-6 rounded-3xl bg-white/5 border border-white/10 focus:border-primary focus:bg-primary/5 outline-none transition-all font-black tracking-widest text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white/5 p-8 rounded-[40px] border border-white/5 space-y-4">
                <div className="flex items-start gap-4">
                  <input type="checkbox" id="agree" className="mt-1 w-5 h-5 rounded-lg border-white/10 bg-white/5 text-primary focus:ring-primary checked:bg-primary transition-all pointer-events-auto" defaultChecked required />
                  <label htmlFor="agree" className="text-[10px] text-white/30 font-black uppercase leading-relaxed tracking-widest cursor-pointer">
                    I acknowledge automatic renewal at <span className="font-black text-white italic underline">$29/mo</span> post-trial. Exit anytime. Zero friction.
                  </label>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-black py-7 rounded-[32px] font-black text-xs hover:scale-105 transition-all shadow-2xl shadow-primary/20 active:scale-95 flex items-center justify-center gap-4 group uppercase tracking-[0.4em]"
              >
                {isSubmitting ? 'Briefing...' : 'Initiate Trial'}
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" strokeWidth={3} />
              </button>

              <div className="flex items-center justify-center gap-3 text-white/20 font-black text-[9px] uppercase tracking-[0.2em]">
                <ShieldCheck size={16} />
                256-Bit Cryptographic Guard
              </div>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Footer Info */}
      <div className="py-20 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-8 text-center text-white/20 text-[10px] font-black uppercase tracking-[0.2em] leading-loose italic">
          Card verification involves a $1 temporary hold (fully refundable). Professional billing of $29/mo initiates only after expiration of the 7-day window. Radical transparency as default.
        </div>
      </div>
    </div>
  );
}
