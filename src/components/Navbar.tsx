import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Zap, Cpu, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Logo = () => (
  <div className="flex items-center gap-3 group">
    <div className="w-10 h-10 glass-cyan rounded-xl flex items-center justify-center rotate-3 group-hover:rotate-0 transition-all duration-500 shadow-[0_0_20px_rgba(0,240,255,0.3)]">
      <Cpu size={20} className="text-neon-cyan" />
    </div>
    <span className="font-display font-bold text-2xl tracking-tighter text-white italic uppercase">Smart <span className="text-gradient">Slots.</span></span>
  </div>
);

export default function Navbar() {
  const { user, signOut } = useAuth();

  return (
    <nav className="fixed top-8 left-0 right-0 z-50 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass px-8 py-5 rounded-[32px] border-white/5 shadow-2xl">
        <Link 
          to="/" 
          className="hover:scale-[1.02] transition-all duration-700"
          style={{ transitionTimingFunction: 'var(--transition-premium)' }}
        >
          <Logo />
        </Link>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-8">
            {!user ? (
              <Link to="/login" className="font-display text-[10px] font-bold text-white/40 hover:text-neon-cyan uppercase tracking-widest transition-all italic">
                Access Matrix
              </Link>
            ) : (
              <button 
                onClick={() => signOut()}
                className="flex items-center gap-2 font-display text-[10px] font-bold text-white/40 hover:text-red-500 uppercase tracking-widest transition-all italic"
              >
                <LogOut size={14} />
                Disconnect
              </button>
            )}
          </div>
          
          {!user ? (
            <Link 
              to="/business/register" 
              className="btn-premium bg-neon-cyan text-space-blue shadow-neon-glow"
            >
              <div className="flex items-center gap-2">
                <Zap size={14} fill="currentColor" />
                Initialize Portal
              </div>
            </Link>
          ) : (
            <Link 
              to="/dashboard" 
              className="btn-premium glass-cyan border-none text-neon-cyan"
            >
              <div className="flex items-center gap-2">
                <LayoutDashboard size={14} />
                Neural Hub
              </div>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
