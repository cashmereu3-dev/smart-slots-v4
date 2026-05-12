import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  ArrowUpRight, 
  ExternalLink, 
  Settings,
  AlertCircle,
  ChevronRight,
  Zap,
  Activity,
  Cpu,
  Database,
  Sparkles,
  Bot,
  BrainCircuit,
  Map as MapIcon
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StudioMap from '../components/StudioMap';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Camera } from 'lucide-react'; // Added missing import

// Mock data for Dashboard
const MOCK_STATS = [
  { label: "Neural Load", value: "84%", icon: <BrainCircuit className="text-neon-cyan" />, trend: "+2%" },
  { label: "Slot Velocity", value: "1.42s", icon: <Zap className="text-electric-purple" />, trend: "-0.2s" },
  { label: "Smart Revenue", value: "$42,800", icon: <DollarSign className="text-neon-cyan" />, trend: "+12%" },
];

const MOCK_AI_INSIGHTS = [
  { id: 1, title: "Dynamic Throttling", desc: "AI detected peak load at 4PM. Recommend 15% price adjustment for premium slots.", type: "optimization" },
  { id: 2, title: "Churn Prediction", desc: "3 clients at risk of desync. Automated recovery protocol initialized.", type: "retention" },
];

const MOCK_STUDIOS = [
  { id: '1', name: 'Nexus Prime', lat: 34.0522, lng: -118.2437 },
  { id: '2', name: 'Matrix Studio', lat: 34.0722, lng: -118.2637 },
];

const MOCK_CHART_DATA = [
  { name: '01:00', val: 400 },
  { name: '04:00', val: 300 },
  { name: '08:00', val: 600 },
  { name: '12:00', val: 800 },
  { name: '16:00', val: 500 },
  { name: '20:00', val: 900 },
  { name: '00:00', val: 700 },
];

const MOCK_SCHEDULE = [
  { time: "09:00 AM", client: "Alexandra Smith", service: "Signature Glow Facial", duration: "60m", status: "confirmed" },
  { time: "10:30 AM", client: "Jordan V.", service: "Quick Glow Refresh", duration: "25m", status: "confirmed" },
  { time: "11:15 AM", client: "Marcus Miller", service: "Deep Tissue Enzyme Mask", duration: "75m", status: "pending" },
  { time: "01:00 PM", client: "Sarah Chen", service: "Hydra-Radiance", duration: "45m", status: "confirmed" },
  { time: "02:30 PM", client: "Emma Wilson", service: "Signature Glow Facial", duration: "60m", status: "confirmed" },
];

import { CinematicLoader } from '../components/Transitions';

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [business, setBusiness] = useState<any>(null);
  const [status, setStatus] = useState<'trialing' | 'active' | 'past_due' | 'cancelled'>('active');
  const [isInitializing, setIsInitializing] = useState(true);

  React.useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  React.useEffect(() => {
    async function fetchBusiness() {
      if (user) {
        const { data, error } = await supabase
          .from('businesses')
          .select('*')
          .eq('id', user.id)
          .single();
        
        if (data) {
          setBusiness(data);
          setStatus(data.status || 'active');
        }
        setIsInitializing(false);
      }
    }

    if (user) {
      fetchBusiness();
    } else if (!authLoading) {
      setIsInitializing(false);
    }
  }, [user, authLoading]);

  if (isInitializing || authLoading) return <CinematicLoader />;

  const containerVars = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
  };

  const itemVars = {
    hidden: { opacity: 0, scale: 0.98, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 1.2, ease: [0.8, 0, 0.2, 1] } }
  };

  return (
    <motion.div 
      variants={containerVars}
      initial="hidden"
      animate="visible"
      className="max-w-7xl mx-auto px-6 py-12 space-y-12"
    >
      {/* Past Due Alert */}
      {status === 'past_due' && (
        <motion.div 
          variants={itemVars}
          className="glass border-red-500/20 p-8 rounded-[48px] flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group shadow-[0_0_50px_rgba(239,68,68,0.1)]"
        >
          <div className="absolute inset-0 bg-red-500/5 animate-pulse" />
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center shrink-0 border-red-500/30">
              <AlertCircle className="text-red-500" size={32} />
            </div>
            <div>
              <p className="text-2xl font-black text-white leading-none mb-2 uppercase italic tracking-tighter">Temporal Lock Triggered</p>
              <p className="text-white/40 font-medium text-sm">Smart Slots access restricted due to billing desync. <span className="text-red-500 font-black italic">Outstanding: 29.00 Cred</span></p>
            </div>
          </div>
          <button className="btn-premium bg-red-500 text-white shadow-[0_0_80px_rgba(239,68,68,0.2)]">
            Synchronize Payments
          </button>
        </motion.div>
      )}

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <motion.div variants={itemVars}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 glass-cyan rounded-xl flex items-center justify-center text-neon-cyan shadow-neon-glow">
              <BrainCircuit size={20} />
            </div>
            <span className="font-display text-[10px] font-bold text-neon-cyan uppercase tracking-[0.6em] italic">Neural Hub v4.0</span>
          </div>
          <h1 className="font-display text-6xl md:text-8xl font-bold text-white italic tracking-tighter uppercase leading-none">
            Welcome, <span className="text-gradient">{business?.name?.split(' ')[0] || user?.email?.split('@')[0] || ' Sarah'}.</span>
          </h1>
          <p className="font-display text-white/20 text-lg font-medium mt-4 max-w-xl italic">Neural engine synchronized. Processing optimized spatial distributions.</p>
        </motion.div>
        
        <motion.div variants={itemVars} className="flex flex-wrap gap-4 relative z-10">
          <Link 
            to="/dashboard/media"
            className="flex items-center gap-3 px-10 py-5 rounded-2xl glass border-white/5 text-white hover:border-electric-purple/50 hover:text-electric-purple transition-all font-display font-bold text-[10px] uppercase tracking-widest italic"
          >
            <Camera size={16} />
            Orchestrator
          </Link>
          <button className="btn-premium bg-neon-cyan text-space-blue shadow-neon-glow flex items-center gap-3">
            <Zap size={16} fill="currentColor" />
            Optimize Flow
          </button>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 relative z-10">
        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-8">
          {/* AI Insights Card */}
          <motion.div 
            variants={itemVars}
            className="glass p-12 rounded-[60px] border-white/5 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-10">
              <button 
                className="flex items-center gap-2 group/btn px-6 py-3 rounded-xl glass border-white/10 text-[10px] font-black uppercase tracking-widest transition-all text-white/40 hover:text-neon-cyan"
              >
                <Bot size={14} className="group-hover/btn:rotate-12 transition-transform" />
                Relaunch Audit
              </button>
            </div>

            <div className="flex items-center gap-6 mb-12">
              <div className="w-16 h-16 glass-cyan rounded-2xl flex items-center justify-center text-neon-cyan shadow-neon-glow">
                <Sparkles size={32} />
              </div>
              <div>
                <h3 className="font-display text-3xl font-bold text-white uppercase italic tracking-tighter">AI Orchestration</h3>
                <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.5em] italic">Active Intelligence Stream</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {MOCK_AI_INSIGHTS.map(insight => (
                <div key={insight.id} className="p-8 glass rounded-[40px] border-white/5 hover:border-neon-cyan/20 transition-premium group/insight cursor-pointer">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[8px] font-black text-neon-cyan uppercase tracking-widest glass-cyan px-4 py-2 rounded-full">{insight.type}</span>
                    <TrendingUp size={16} className="text-white/10 group-hover/insight:text-neon-cyan transition-colors" />
                  </div>
                  <h4 className="font-display font-bold text-xl text-white uppercase italic tracking-tight mb-4 leading-none">{insight.title}</h4>
                  <p className="text-white/40 text-xs leading-relaxed italic line-clamp-2">"{insight.desc}"</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Map Nexus */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass p-10 rounded-[60px] border-white/5 relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-electric-purple">
                  <MapIcon size={24} />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white uppercase italic tracking-tighter text-gradient">Node Nexus</h3>
                  <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.3em] italic">Live Infrastructure Distribution</p>
                </div>
              </div>
            </div>
            <StudioMap studios={MOCK_STUDIOS} />
          </motion.div>

          {/* Activity Chart moved to wide layout */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-10 rounded-[60px] border-white/5 space-y-10"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 glass rounded-xl flex items-center justify-center text-electric-purple">
                  <Activity size={20} />
                </div>
                <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter text-gradient">Smart Throughput.</h2>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_CHART_DATA}>
                  <defs>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00F0FF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00F0FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 10, fontWeight: 900 }} />
                  <Tooltip contentStyle={{ backgroundColor: '#0A0E27', border: '1px solid rgba(0,240,255,0.2)', borderRadius: '16px', fontSize: '10px', color: '#fff' }} />
                  <Area type="monotone" dataKey="val" stroke="#00F0FF" strokeWidth={4} fillOpacity={1} fill="url(#colorVal)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <div className="space-y-6">
            {MOCK_STATS.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass p-10 rounded-[48px] border-white/5 relative group hover:border-neon-cyan/20 transition-all"
              >
                <div className="flex items-center justify-between mb-8 relative z-10">
                  <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center border-white/10 group-hover:glass-cyan transition-all">
                    {stat.icon}
                  </div>
                  <div className="flex items-center gap-1.5 text-neon-cyan glass-cyan px-3 py-1.5 rounded-full text-[10px] font-black italic">
                    <TrendingUp size={12} strokeWidth={4} />
                    {stat.trend}
                  </div>
                </div>
                <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mb-2 italic">{stat.label}</p>
                <p className="text-4xl font-black text-white tracking-tighter uppercase italic">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass p-10 rounded-[60px] border-white/5 space-y-10"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter text-gradient">Temporal Stream.</h2>
            </div>
            <div className="space-y-6">
              {MOCK_SCHEDULE.slice(0, 4).map((apt, i) => (
                <div key={i} className="flex gap-6 group cursor-pointer relative">
                  <div className="flex flex-col items-center gap-2">
                    <div className={`w-3 h-3 rounded-full border-2 ${apt.status === 'conf' ? 'bg-neon-cyan border-neon-cyan animate-pulse shadow-[0_0_10px_rgba(0,240,255,0.5)]' : 'border-white/10'}`} />
                    <div className="w-px h-full bg-white/5" />
                  </div>
                  <div className="pb-8">
                    <p className="text-[10px] font-black text-white/20 uppercase tracking-widest italic mb-2 leading-none">{apt.time}</p>
                    <h4 className="font-black text-white uppercase italic tracking-tight group-hover:text-gradient transition-colors leading-none">{apt.client}</h4>
                    <p className="text-white/40 text-[10px] font-black uppercase tracking-widest mt-1 italic">{apt.service}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
