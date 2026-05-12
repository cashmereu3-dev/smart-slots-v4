import React from 'react';
import { motion } from 'motion/react';
import { Mail, ArrowRight, Zap, ShieldCheck, Cpu } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import ThreeScene from '../components/ThreeScene';
import { supabase } from '../lib/supabase';

export default function Login() {
  const [email, setEmail] = React.useState('');
  const [isSent, setIsSent] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const navigate = useNavigate();

  React.useEffect(() => {
    supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        navigate('/dashboard');
      }
    });
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error: signUpError } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: window.location.origin + '/dashboard',
      },
    });

    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
    } else {
      setIsSent(true);
      setLoading(false);
    }
  };

  if (isSent) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <ThreeScene />
        </div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass p-12 rounded-[60px] border-white/5 text-center relative z-10"
        >
          <div className="w-24 h-24 glass-cyan rounded-[40px] flex items-center justify-center mx-auto mb-8 border border-neon-cyan/20 shadow-[0_0_40px_rgba(0,240,255,0.2)]">
            <Mail className="text-neon-cyan" size={40} />
          </div>
          <h2 className="text-3xl font-black text-white mb-4 tracking-tighter uppercase italic">Packet Dispatched</h2>
          <p className="text-white/40 mb-10 leading-relaxed font-medium">
            We've transmitted a secure access link to <span className="text-neon-cyan font-black">{email}</span>. Synchronize your terminal via the link.
          </p>
          <div className="pt-8 border-t border-white/5">
            <button onClick={() => setIsSent(false)} className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] hover:text-neon-cyan transition-colors">
              Re-Initiate Sequence
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
        <ThreeScene />
      </div>
      
      <div className="w-full max-w-md space-y-12 relative z-10">
        <div className="text-center space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 glass-cyan text-neon-cyan px-6 py-2 rounded-full font-display text-[10px] font-bold uppercase tracking-[0.3em] italic border border-neon-cyan/20"
          >
            <ShieldCheck size={12} />
            Encrypted Authorization
          </motion.div>
          <h1 className="font-display text-5xl font-bold text-white tracking-tighter uppercase italic leading-none">
            System <span className="text-gradient">Access</span>
          </h1>
          <p className="text-white/30 font-display font-medium leading-relaxed uppercase text-[10px] tracking-widest">
            Declare your digital identity to synchronize with the Smart Slots network.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass p-10 rounded-[60px] border-white/5 shadow-2xl relative"
        >
          <div className="absolute -top-10 -right-10 w-24 h-24 glass-cyan rounded-full animate-pulse blur-3xl opacity-20" />
          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] uppercase font-black tracking-widest italic animate-shake">
                {error}
              </div>
            )}
            <div className="space-y-3">
              <div className="flex items-center justify-between ml-4">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 italic">Node Identifier</label>
                <Cpu size={12} className="text-white/10" />
              </div>
              <input 
                required
                disabled={loading}
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="u@smart-slots.com"
                className="w-full px-8 py-6 rounded-[32px] glass border-white/5 focus:border-neon-cyan/30 outline-none transition-all font-black text-white uppercase italic tracking-widest placeholder:text-white/10 disabled:opacity-50"
              />
            </div>
            <button 
              type="submit"
              disabled={loading}
              className="btn-magnetic w-full bg-neon-cyan text-space-blue py-6 rounded-[32px] font-black text-xs hover:bg-white transition-all shadow-[0_0_50px_rgba(0,240,255,0.2)] flex items-center justify-center gap-3 uppercase tracking-[0.4em] italic group disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Authorize'}
              {!loading && <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" strokeWidth={3} />}
            </button>
          </form>
        </motion.div>

        <p className="text-center text-[10px] font-black text-white/20 uppercase tracking-[0.5em] italic">
          New Node? <Link to="/business/register" className="text-neon-cyan hover:text-white transition-colors">Register Profile</Link>
        </p>
      </div>
    </div>
  );
}
