import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, MapPin, Music, Palmtree, Dumbbell, Palette, Users, Zap, ArrowRight, Check, Star, Shield, Sparkles } from 'lucide-react';
import ThreeScene from '../components/ThreeScene';
import { supabase } from '../lib/supabase';

const PRICING_PLANS = [
  {
    name: "Specialist",
    price: "$29",
    features: ["Custom Booking Page", "100% Commission-Free", "Unlimited Bookings", "SMS Notifications", "Financial Dashboard"],
    popular: true
  },
  {
    name: "Enterprise",
    price: "$99",
    features: ["Everything in Specialist", "Multiple Locations", "Staff Management", "API Access", "Priority Concierge Support"],
    popular: false
  }
];

type FeaturedNode = {
  id: string;
  name: string;
  tagline: string;
  image: string;
  type: 'TITAN' | 'RISING_STAR' | 'VISIONARY';
  category: string;
};

const DEFAULT_NODES: FeaturedNode[] = [
  {
    id: '1',
    name: "Luna Hair Collective",
    tagline: "Avant-garde hair artistry.",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80",
    type: 'TITAN',
    category: 'Hair Artistry'
  },
  {
    id: '2',
    name: "Aether Real Estate",
    tagline: "High-yield luxury architecture.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
    type: 'RISING_STAR',
    category: 'Luxury Architecture'
  },
  {
    id: '3',
    name: "Glow Skin Studio",
    tagline: "The frontier of skin science.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80",
    type: 'VISIONARY',
    category: 'Skincare'
  }
];

const getNeonGlow = (type: string) => {
  switch (type) {
    case 'TITAN': return 'shadow-[0_0_20px_rgba(0,255,242,0.5)] border-cyan-400';
    case 'RISING_STAR': return 'shadow-[0_0_20px_rgba(188,19,254,0.5)] border-purple-500';
    case 'VISIONARY': return 'shadow-[0_0_20px_rgba(212,175,55,0.5)] border-yellow-500';
    default: return 'border-white/10';
  }
};

export default function Home() {
  const [featuredNodes, setFeaturedNodes] = useState<FeaturedNode[]>(DEFAULT_NODES);

  useEffect(() => {
    async function fetchNodes() {
      const { data } = await supabase
        .from('businesses')
        .select('*')
        .limit(3);
      
      if (data && data.length > 0) {
        const dynamicNodes = data.map((b: any) => ({
          id: b.id,
          name: b.name,
          tagline: b.tagline || "Elite operations node.",
          image: b.image_url || "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80",
          type: b.type || 'VISIONARY',
          category: b.category || 'Professional'
        }));
        setFeaturedNodes(dynamicNodes);
      }
    }
    fetchNodes();
  }, []);
  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="bg-bg-dark min-h-screen selection:bg-neon-cyan/30 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[110vh] flex items-center pt-20 px-6 overflow-hidden">
        <ThreeScene />
        
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1fr_1fr] gap-12 items-center relative z-10">
          <motion.div 
            variants={containerVars}
            initial="hidden"
            animate="visible"
            className="space-y-12"
          >
            <div className="space-y-8">
              <motion.div 
                variants={itemVars}
                className="inline-flex items-center gap-3 glass-cyan px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-neon-cyan shadow-neon-glow"
              >
                <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
                Next-Gen Protocol v4.0
              </motion.div>
              
              <motion.h1 
                variants={itemVars}
                className="font-display text-7xl md:text-[160px] font-bold leading-[0.75] tracking-tighter"
              >
                Intelligent <br />
                <span className="text-gradient">Scheduling.</span>
              </motion.h1>
              
              <motion.p 
                variants={itemVars}
                className="text-xl md:text-2xl font-display font-medium max-w-lg leading-tight italic text-white/60"
              >
                The premium infrastructure for elite digital operations.
              </motion.p>
            </div>
            
            <motion.div 
              variants={itemVars}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 pt-4"
            >
              <Link 
                to="/business/register" 
                className="btn-premium bg-white text-space-blue flex items-center justify-center gap-3 shadow-[0_0_80px_rgba(255,255,255,0.1)] px-12 py-6 rounded-2xl"
              >
                <span className="text-lg font-black italic">Initialize System</span>
                <ArrowRight size={20} className="text-neon-cyan" />
              </Link>
              <Link 
                to="/login" 
                className="px-10 py-5 rounded-2xl font-bold text-white/40 hover:text-white transition-all text-center italic uppercase tracking-widest text-[10px]"
              >
                Enter Matrix
              </Link>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block relative"
          >
            <div className="absolute inset-0 bg-neon-cyan/10 blur-[150px] rounded-full animate-pulse-cyan" />
            <div className="glass p-4 rounded-[60px] border-white/10 relative z-10 rotate-2 hover:rotate-0 transition-premium">
              <div className="relative overflow-hidden rounded-[50px]">
                <div className="absolute inset-0 bg-linear-to-t from-bg-dark to-transparent opacity-60 z-10" />
                <img 
                  src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80" 
                  alt="Elite Studio" 
                  className="w-full h-[700px] object-cover grayscale brightness-75 scale-110 hover:scale-100 transition-premium"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-12 left-12 right-12 z-20 space-y-6">
                  <div className="glass p-8 rounded-[40px] border-white/20 backdrop-blur-3xl">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-neon-cyan font-black text-[8px] uppercase tracking-[0.4em] mb-1 italic">Identity Verified</p>
                        <p className="text-3xl font-black italic tracking-tighter text-white">Nexus Prime</p>
                      </div>
                      <div className="w-14 h-14 rounded-2xl glass-cyan flex items-center justify-center text-neon-cyan shadow-neon-glow">
                        <Shield size={24} />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: '84%' }}
                          transition={{ duration: 2, delay: 1 }}
                          className="h-full bg-neon-cyan"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Selection Section */}
      <section className="py-32 px-6 relative z-10">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="text-center space-y-6">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="font-display text-5xl md:text-8xl font-black italic uppercase tracking-tighter"
            >
              Featured <span className="text-gradient">Nodes.</span>
            </motion.h2>
            <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.6em] italic text-center">Elite Selection Protocol Status</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredNodes.map((node, i) => (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link 
                  to={`/business/${node.name.toLowerCase().replace(/ /g, '-')}`} 
                  className={`group block glass p-4 rounded-[50px] border-2 transition-premium duration-700 hover:scale-[1.02] ${getNeonGlow(node.type)}`}
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[40px]">
                    <img 
                      src={node.image} 
                      alt={node.name} 
                      className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-premium duration-1000"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-bg-dark via-transparent to-transparent opacity-80" />
                    
                    <div className="absolute top-6 right-6">
                      <div className={`px-4 py-2 glass border-none rounded-full text-[8px] font-black uppercase tracking-widest italic flex items-center gap-2 ${
                        node.type === 'TITAN' ? 'text-neon-cyan' : node.type === 'RISING_STAR' ? 'text-electric-purple' : 'text-yellow-500'
                      }`}>
                        <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                          node.type === 'TITAN' ? 'bg-neon-cyan' : node.type === 'RISING_STAR' ? 'bg-electric-purple' : 'bg-yellow-500'
                        }`} />
                        {node.type.replace('_', ' ')}
                      </div>
                    </div>

                    <div className="absolute bottom-8 left-8 right-8 space-y-2">
                      <p className="text-white/40 font-black text-[8px] uppercase tracking-[0.4em] italic">{node.category}</p>
                      <h4 className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none">{node.name}</h4>
                      <p className="text-white/60 text-xs font-medium italic opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-500">
                        "{node.tagline}"
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center">
            <button className="btn-premium glass border-white/5 text-white/40 hover:text-white italic">
              Access Full Network Registry
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-40 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-6 mb-24">
            <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tighter uppercase italic text-gradient">The Price of Power.</h2>
            <p className="text-gradient font-black max-w-xl mx-auto uppercase tracking-widest text-[10px] italic">Automated Enterprise Infrastructure. No Scaling Fees.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {PRICING_PLANS.map((plan, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`glass p-12 rounded-[48px] border-2 transition-all duration-500 hover:scale-[1.02] relative group ${
                  plan.popular ? 'border-neon-cyan/30 bg-neon-cyan/5 shadow-[0_0_50px_rgba(0,240,255,0.1)]' : 'border-white/5'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-cyan text-space-blue px-6 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                    Recommended
                  </div>
                )}
                
                <h3 className="text-2xl font-black uppercase mb-2 text-gradient">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-5xl font-black">{plan.price}</span>
                  <span className="text-white/40 font-bold">/month</span>
                </div>
                
                <div className="space-y-4 mb-12">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-center gap-3 text-white/60">
                      <div className="w-5 h-5 rounded-full bg-neon-cyan/10 flex items-center justify-center text-neon-cyan shrink-0">
                        <Check size={12} strokeWidth={4} />
                      </div>
                      <span className="text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                  plan.popular ? 'bg-neon-cyan text-space-blue hover:shadow-[0_0_30px_rgba(0,240,255,0.3)]' : 'bg-white/5 text-white hover:bg-white/10'
                }`}>
                  Select Configuration
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Audio Protocol Section */}
      <section className="py-32 px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            animate={{ 
              borderColor: [
                'rgba(255,255,255,0.1)', 
                'rgba(0,255,242,0.3)', 
                'rgba(188,19,254,0.3)', 
                'rgba(212,175,55,0.3)', 
                'rgba(255,255,255,0.1)'
              ],
              boxShadow: [
                '0 0 15px rgba(0,255,242,0.1)',
                '0 0 30px rgba(0,255,242,0.3)',
                '0 0 30px rgba(188,19,254,0.3)',
                '0 0 30px rgba(212,175,55,0.3)',
                '0 0 15px rgba(0,255,242,0.1)'
              ]
            }}
            transition={{ 
              duration: 8, 
              repeat: Infinity, 
              ease: "linear"
            }}
            viewport={{ once: true }}
            className="backdrop-blur-xl bg-black/60 p-12 md:p-20 rounded-[60px] border text-center space-y-12"
          >
            <div className="space-y-6">
              <h2 className="font-display text-4xl md:text-6xl font-black tracking-tighter uppercase text-white italic">
                SilverFoxx2u <br />
                <span className="text-gradient">"The Good Music Collection"</span>
              </h2>
              <motion.p 
                animate={{ 
                  color: [
                    'rgba(255,255,255,0.4)', 
                    'rgba(0,255,242,0.8)', 
                    'rgba(188,19,254,0.8)', 
                    'rgba(212,175,55,0.8)', 
                    'rgba(255,255,255,0.4)'
                  ]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="text-white/40 text-sm md:text-base italic font-medium max-w-lg mx-auto leading-relaxed uppercase tracking-[0.2em]"
              >
                The sonic frequency of elite digital operations.
              </motion.p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {[
                { name: "Apple Music", url: "https://music.apple.com/in/artist/silverfoxx2u/1877831751", icon: <Music size={18} /> },
                { name: "Tidal", url: "https://tidal.com/artist/74621901/u", icon: <Zap size={18} /> },
                { name: "YouTube Music", url: "https://music.youtube.com/browse/MPREb_d0shGzUQpc6", icon: <Music size={18} /> }
              ].map((link) => (
                <motion.a 
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  animate={{ 
                    borderColor: [
                      'rgba(255,255,255,0.05)', 
                      'rgba(0,255,242,0.4)', 
                      'rgba(188,19,254,0.4)', 
                      'rgba(212,175,55,0.4)', 
                      'rgba(255,255,255,0.05)'
                    ],
                    color: [
                      'rgba(255,255,255,0.4)', 
                      'rgba(0,255,242,1)', 
                      'rgba(188,19,254,1)', 
                      'rgba(212,175,55,1)', 
                      'rgba(255,255,255,0.4)'
                    ]
                  }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="flex items-center gap-3 px-8 py-5 rounded-2xl glass border text-white/40 hover:shadow-[0_0_30px_rgba(0,240,255,0.2)] transition-all italic font-display font-bold text-[10px] uppercase tracking-widest"
                >
                  {link.icon}
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          {[
            {
              title: "Encrypted Data",
              desc: "Military-grade encryption for all client data and transaction records.",
              icon: <Shield size={24} />
            },
            {
              title: "Instant Slots",
              desc: "Cloud-native architecture ensures sub-100ms response times globally.",
              icon: <Zap size={24} />
            },
            {
              title: "Digital Concierge",
              desc: "AI-native agent trained on your business logic. Manages schedule and client intent autonomously.",
              icon: <Users size={24} />
            }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6 group"
            >
              <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center text-neon-cyan group-hover:scale-110 transition-transform group-hover:shadow-[0_0_30px_rgba(0,240,255,0.2)]">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-black tracking-tight text-gradient uppercase italic">{feature.title}</h3>
              <p className="text-white/50 leading-relaxed font-medium">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
}
