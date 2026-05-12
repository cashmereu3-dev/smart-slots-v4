import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Clock, 
  Phone, 
  Globe, 
  Star, 
  Calendar, 
  ChevronRight, 
  Info, 
  X,
  CheckCircle2,
  ChevronLeft,
  User as UserIcon,
  MessageSquare,
  ArrowDown,
  Sparkles,
  Zap,
  ShieldCheck,
  Instagram,
  Clapperboard as TikTok,
  TrendingUp,
  Award,
  Verified,
  Camera,
  Play
} from 'lucide-react';
import { useState, useEffect } from 'react';
import ThreeScene from '../components/ThreeScene';

const MOCK_BUSINESS = {
  name: "Glow Skin Studio",
  category: "Skincare & Aesthetics",
  location: "SoHo, Manhattan",
  stats: {
    bookings: "2.4k+",
    rating: "4.9",
    verified: true
  },
  description: "Boutique skincare studio specializing in advanced facials and aesthetic treatments. We focus on natural beauty and holistic wellness to give you that everlasting glow.",
  address: "123 Aesthetic Way, SoHo, NY 10013",
  hours: [
    { day: "Monday", slots: "9:00 AM - 6:00 PM" },
    { day: "Tuesday", slots: "9:00 AM - 6:00 PM" },
    { day: "Wednesday", slots: "9:00 AM - 8:00 PM" },
    { day: "Thursday", slots: "9:00 AM - 6:00 PM" },
    { day: "Friday", slots: "9:00 AM - 7:00 PM" },
    { day: "Saturday", slots: "10:00 AM - 4:00 PM" },
    { day: "Sunday", slots: "Closed" },
  ],
  gallery: [
    { id: 1, type: 'video', url: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80', label: 'Signature Treatment' },
    { id: 2, type: 'image', url: 'https://images.unsplash.com/photo-1570172619380-4107ad0e9f1a?auto=format&fit=crop&q=80', label: 'Lounge' },
    { id: 3, type: 'image', url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80', label: 'Deep Pore Cleanse' },
    { id: 4, type: 'image', url: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&q=80', label: 'Hydra-Facial' },
    { id: 5, type: 'image', url: 'https://images.unsplash.com/photo-1614806687379-44f07e681172?auto=format&fit=crop&q=80', label: 'Serum Station' },
    { id: 6, type: 'image', url: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80', label: 'Restoration' },
  ],
  services: [
    { id: 's1', name: "Signature Glow Facial", duration: "60 min", price: "$120", info: "Dual-layer hydration with molecular oxygen infusion." },
    { id: 's2', name: "Hydra-Radiance Treatment", duration: "45 min", price: "$95", info: "Lactic acid peel with botanical restoration." },
    { id: 's3', name: "Deep Tissue Enzyme Mask", duration: "75 min", price: "$150", info: "Lymphatic drainage and enzyme activation." },
    { id: 's4', name: "Quick Glow Refresh", duration: "25 min", price: "$55", info: "The lunch-break glow protocol." },
  ],
  staff: [
    { id: 'st1', name: "Sarah J.", role: "Lead Esthetician", photo: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&q=80" },
    { id: 'st2', name: "Michael T.", role: "Skin Specialist", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80" },
  ],
  isActive: true
};

export default function BusinessProfile() {
  const { slug } = useParams();
  const business = MOCK_BUSINESS;
  
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [showSticky, setShowSticky] = useState(false);
  const [selection, setSelection] = useState({
    serviceId: '',
    staffId: '',
    date: '',
    time: '',
    name: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowSticky(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!business.isActive) {
    return (
      <div className="min-h-screen bg-bg-dark flex flex-col items-center justify-center px-6 text-center">
        <div className="w-24 h-24 glass-cyan rounded-full flex items-center justify-center mb-8">
          <Info size={48} className="text-neon-cyan" />
        </div>
        <h1 className="text-4xl font-black mb-4 text-gradient">Profile Offline</h1>
        <p className="text-white/40 max-w-md text-lg leading-relaxed font-medium">
          Access restricted. This network node is currently processing operational updates.
        </p>
      </div>
    );
  }

  const handleBookService = (serviceId: string) => {
    setSelection({ ...selection, serviceId });
    setBookingStep(2);
    setIsBookingOpen(true);
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsConfirmed(true);
  };

  const resetBooking = () => {
    setIsBookingOpen(false);
    setBookingStep(1);
    setIsConfirmed(false);
  };

  return (
    <div className="bg-bg-dark min-h-screen selection:bg-neon-cyan/30">
      {/* Immersive Header */}
      <div className="relative h-[600px] overflow-hidden flex items-end">
        <ThreeScene />
        <div className="absolute inset-0 bg-linear-to-t from-bg-dark via-bg-dark/20 to-transparent" />
        
        <div className="max-w-7xl mx-auto w-full px-6 pb-20 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end gap-10"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-neon-cyan/20 blur-2xl group-hover:bg-neon-cyan/40 transition-colors" />
              <div className="w-40 h-40 md:w-56 md:h-56 rounded-[48px] glass border-white/20 p-2 relative">
                <img 
                  src="https://images.unsplash.com/photo-1541252260730-0412e8e2108e?auto=format&fit=crop&q=80" 
                  alt="Logo" 
                  className="w-full h-full object-cover rounded-[38px] grayscale opacity-80"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="glass-cyan px-4 py-1 rounded-full text-neon-cyan font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
                  Live Sync Active
                </span>
                <span className="flex items-center gap-1.5 glass px-4 py-1 rounded-full text-white/80 text-[10px] uppercase tracking-widest font-black">
                  <Award size={12} className="text-neon-cyan" />
                  {business.stats.rating} Elite Rating
                </span>
                {business.stats.verified && (
                  <Verified size={18} className="text-neon-cyan fill-neon-cyan/20" />
                )}
              </div>
              <div className="space-y-2">
                <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.6em] italic leading-none">{business.category}</p>
                <h1 className="text-6xl md:text-9xl font-black leading-none italic uppercase tracking-tighter text-gradient">
                  {business.name}
                </h1>
              </div>
              <div className="flex items-center gap-8 text-white/40 text-xs font-black uppercase tracking-[0.3em] italic">
                <span className="flex items-center gap-2">
                  <MapPin size={16} className="text-neon-cyan" />
                  {business.location}
                </span>
                <span className="flex items-center gap-2">
                  <TrendingUp size={16} className="text-electric-purple" />
                  {business.stats.bookings} Booked
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 lg:grid lg:grid-cols-12 gap-20">
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-24">
          {/* About */}
          <section className="relative">
            <div className="absolute -left-10 top-0 w-1 h-20 bg-neon-cyan opacity-20" />
            <h2 className="text-xs font-black text-neon-cyan uppercase tracking-[0.4em] mb-6">Mission Directive</h2>
            <p className="text-2xl text-white/60 leading-[1.6] font-medium max-w-3xl">
              {business.description}
            </p>
          </section>

          {/* Gallery / Social Profile */}
          <section>
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-xs font-black text-neon-cyan uppercase tracking-[0.4em] mb-2 leading-none">Portfolio Spectrum</h2>
                <h3 className="text-3xl font-black italic uppercase tracking-tighter text-white">Visual <span className="text-gradient">Evidence.</span></h3>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/20 hover:text-white transition-colors cursor-pointer">
                  <Instagram size={20} />
                </div>
                <div className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/20 hover:text-white transition-colors cursor-pointer">
                  <TikTok size={20} />
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {business.gallery.map((item, i) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative rounded-[32px] overflow-hidden glass group cursor-pointer ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
                >
                  <img 
                    src={item.url} 
                    alt={item.label} 
                    className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-premium duration-1000"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-bg-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                    <p className="text-[10px] font-black text-neon-cyan uppercase tracking-widest italic">{item.label}</p>
                  </div>
                  {item.type === 'video' && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 glass rounded-full flex items-center justify-center text-white opacity-60">
                      <Play size={24} fill="white" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </section>

          {/* Services */}
          <section>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <h2 className="text-xs font-black text-white/20 uppercase tracking-[0.4em] mb-4 italic leading-none">Service Catalog</h2>
                <h3 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-white">System <span className="text-neon-cyan">Nodes.</span></h3>
              </div>
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] font-medium italic">{business.services.length} Optimizations Available</p>
            </div>
            <div className="grid gap-6">
              {business.services.map((service, i) => (
                <motion.div 
                  key={service.id} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => handleBookService(service.id)}
                  className="group relative glass p-10 rounded-[50px] border-white/5 hover:border-neon-cyan/40 transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-8 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-linear-to-r from-neon-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex flex-col md:flex-row md:items-center gap-10 relative z-10">
                    <div className="text-6xl font-black text-white/5 tracking-tighter group-hover:text-neon-cyan/20 transition-colors hidden md:block">
                      0{i + 1}
                    </div>
                    <div>
                      <h3 className="font-black text-3xl text-white uppercase tracking-tighter italic mb-4 group-hover:text-neon-cyan transition-colors">{service.name}</h3>
                      <p className="text-white/40 text-sm italic font-medium mb-6 leading-relaxed">"{service.info}"</p>
                      <div className="flex flex-wrap items-center gap-6 text-[10px] text-white/30 font-black uppercase tracking-widest">
                        <span className="flex items-center gap-2"><Clock size={14} className="text-neon-cyan"/> {service.duration} Session</span>
                        <span className="w-1 h-1 rounded-full bg-white/10" />
                        <span className="text-white/60">{service.price} Credits</span>
                        <span className="w-1 h-1 rounded-full bg-white/10" />
                        <span className="text-neon-cyan italic">Instant Confirmation</span>
                      </div>
                    </div>
                  </div>
                  <div className="btn-premium bg-white/5 group-hover:bg-neon-cyan group-hover:text-space-blue transition-premium shrink-0 text-center">
                    Book Node
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Staff */}
          <section>
            <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white mb-10">The <span className="text-electric-purple">Operators.</span></h2>
            <div className="grid md:grid-cols-2 gap-8">
              {business.staff.map((member) => (
                <div key={member.id} className="glass p-8 rounded-[48px] border-white/5 flex items-center gap-8 group hover:border-electric-purple/30 transition-all">
                  <div className="relative">
                    <div className="absolute inset-0 bg-electric-purple/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="w-24 h-24 rounded-3xl overflow-hidden glass border-white/10 relative">
                      <img src={member.photo} alt={member.name} className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-white uppercase tracking-tight italic mb-1">{member.name}</h4>
                    <p className="text-[10px] text-white/30 font-black uppercase tracking-widest">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 mt-12 lg:mt-0">
          <div className="glass p-10 rounded-[60px] border-white/5 sticky top-24 space-y-12">
            <div className="space-y-8">
              <div className="space-y-6">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Temporal Window</p>
                <div className="space-y-4">
                  {business.hours.map((row, index) => (
                    <div key={index} className={`flex justify-between items-center text-xs font-bold uppercase tracking-widest ${row.day === 'Sunday' ? 'opacity-20' : 'text-white/60'}`}>
                      <span>{row.day}</span>
                      <span className="text-white/40">{row.slots}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="h-px bg-white/5" />

              <div className="space-y-6">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Contact Node</p>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin size={20} className="text-neon-cyan mt-1 shrink-0" />
                    <span className="text-sm text-white/40 leading-relaxed font-medium">{business.address}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone size={20} className="text-neon-cyan shrink-0" />
                    <span className="text-sm font-black text-white italic">+1 (212) 555-0198</span>
                  </div>
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsBookingOpen(true)}
                className="w-full bg-neon-cyan text-space-blue font-black py-6 rounded-3xl text-xs uppercase tracking-[0.3em] shadow-[0_0_50px_rgba(0,240,255,0.2)] hover:shadow-[0_0_80px_rgba(0,240,255,0.4)] transition-all"
              >
                Initialize Booking
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Mobile Booking bar */}
      <AnimatePresence>
        {showSticky && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-10 left-6 right-6 z-40"
          >
            <div className="glass px-8 py-5 rounded-[32px] border-neon-cyan/30 flex items-center justify-between shadow-[0_0_80px_rgba(0,0,0,0.5)]">
              <div>
                <p className="text-neon-cyan font-black text-[8px] uppercase tracking-widest italic">{business.name}</p>
                <p className="text-white font-black text-sm italic uppercase tracking-tighter">Slots Available Today</p>
              </div>
              <button 
                onClick={() => setIsBookingOpen(true)}
                className="btn-premium bg-neon-cyan text-space-blue italic px-10"
              >
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modern Booking Interface */}
      <AnimatePresence>
        {isBookingOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={resetBooking}
              className="absolute inset-0 bg-space-blue/80 backdrop-blur-xl"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotateY: 90 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotateY: -90 }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              className="relative glass-cyan w-full max-w-2xl rounded-[60px] shadow-[0_0_100px_rgba(0,240,255,0.1)] overflow-hidden border-neon-cyan/20"
            >
              <div className="p-12 md:p-16">
                <div className="flex items-center justify-between mb-12">
                  <div className="flex items-center gap-6">
                    {bookingStep > 1 && !isConfirmed && (
                      <button 
                        onClick={() => setBookingStep(prev => prev - 1)}
                        className="w-14 h-14 glass hover:glass-cyan rounded-2xl flex items-center justify-center text-white/40 transition-colors"
                      >
                        <ChevronLeft size={24} />
                      </button>
                    )}
                    <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter">
                      {isConfirmed ? 'Smart Slots Synchronized' : `Sequence 0${bookingStep}`}
                    </h3>
                  </div>
                  <button 
                    onClick={resetBooking}
                    className="w-14 h-14 glass hover:glass-cyan rounded-2xl flex items-center justify-center text-white/40 transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="min-h-[400px]">
                  {isConfirmed ? (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center py-10"
                    >
                      <div className="w-24 h-24 glass-cyan text-neon-cyan rounded-full flex items-center justify-center mx-auto mb-10">
                        <ShieldCheck size={48} className="animate-pulse" />
                      </div>
                      <h4 className="text-5xl font-black text-white mb-4 tracking-tighter leading-none italic uppercase">Access Granted.</h4>
                      <p className="text-white/40 mb-12 max-w-xs mx-auto font-medium text-lg capitalize">
                        Encryption successful. Your temporal window is locked.
                      </p>
                      
                      <button 
                        onClick={resetBooking}
                        className="w-full bg-neon-cyan text-space-blue font-black py-6 rounded-3xl hover:shadow-[0_0_50px_rgba(0,240,255,0.3)] transition-all uppercase tracking-[0.4em] text-[10px]"
                      >
                        Terminate Session
                      </button>
                    </motion.div>
                  ) : (
                    <div className="space-y-10">
                      {/* Step Views */}
                      {bookingStep === 1 && (
                        <div className="space-y-4">
                          <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mb-4 text-center italic leading-relaxed">Select Interaction Surface</p>
                          {business.services.map(service => (
                            <button 
                              key={service.id}
                              onClick={() => {
                                setSelection({ ...selection, serviceId: service.id });
                                setBookingStep(2);
                              }}
                              className={`w-full p-8 rounded-[40px] border-2 text-left transition-all ${
                                selection.serviceId === service.id 
                                  ? 'border-neon-cyan bg-neon-cyan/10' 
                                  : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.05]'
                              }`}
                            >
                              <div className="flex justify-between items-center">
                                <div>
                                  <h5 className="font-black text-xl text-white uppercase italic tracking-tighter">{service.name}</h5>
                                  <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mt-2 italic">{service.duration} • {service.price} Cred</p>
                                </div>
                                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${selection.serviceId === service.id ? 'border-neon-cyan bg-neon-cyan text-space-blue' : 'border-white/10'}`}>
                                  {selection.serviceId === service.id && <CheckCircle2 size={16} strokeWidth={4} />}
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}

                      {bookingStep === 2 && (
                        <div className="space-y-6">
                          <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mb-4 text-center italic">Assign Primary Operator</p>
                          <div className="grid grid-cols-2 gap-6">
                            {business.staff.map(member => (
                              <button 
                                key={member.id}
                                onClick={() => {
                                  setSelection({ ...selection, staffId: member.id });
                                  setBookingStep(3);
                                }}
                                className={`p-8 rounded-[50px] border-2 text-center transition-all ${
                                  selection.staffId === member.id 
                                    ? 'border-neon-cyan bg-neon-cyan/10 shadow-[0_0_40px_rgba(0,240,255,0.1)]' 
                                    : 'border-white/5 bg-white/[0.02]'
                                }`}
                              >
                                <div className="w-24 h-24 rounded-[32px] overflow-hidden mx-auto mb-6 glass p-1">
                                  <img src={member.photo} alt={member.name} className="w-full h-full object-cover rounded-[28px] grayscale group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                                </div>
                                <h5 className="font-black text-lg text-white uppercase italic tracking-tighter">{member.name}</h5>
                                <p className="text-[10px] text-white/30 font-black uppercase tracking-widest mt-1 italic">{member.role}</p>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {bookingStep === 3 && (
                        <div className="space-y-12">
                          <div className="flex items-center gap-6 p-8 glass-cyan rounded-3xl border border-neon-cyan/20">
                            <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center font-black text-3xl text-neon-cyan shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                              15
                            </div>
                            <div>
                              <p className="text-[10px] font-black text-neon-cyan uppercase tracking-[0.4em] italic leading-none">Targeted Temporal</p>
                              <p className="text-2xl font-black text-white tracking-tighter uppercase italic mt-1">Friday, May 15</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-4">
                            {['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM', '5:30 PM'].map(time => (
                              <button 
                                key={time}
                                onClick={() => {
                                  setSelection({ ...selection, time });
                                  setBookingStep(4);
                                }}
                                className={`py-6 rounded-2xl border font-black text-[10px] transition-all uppercase tracking-[0.2em] italic ${
                                  selection.time === time 
                                    ? 'bg-neon-cyan text-space-blue border-neon-cyan shadow-[0_0_30px_rgba(0,240,255,0.3)]' 
                                    : 'bg-white/5 text-white/40 border-white/5 hover:border-white/20'
                                }`}
                              >
                                {time}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {bookingStep === 4 && (
                        <div className="space-y-8">
                          <div className="space-y-4">
                            <div className="space-y-3">
                              <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] ml-2">Identity Signature</label>
                              <input 
                                autoFocus
                                type="text" 
                                placeholder="FULL NAME"
                                className="w-full px-8 py-6 rounded-3xl bg-white/[0.03] border-2 border-white/5 focus:border-neon-cyan focus:bg-white/[0.06] outline-none transition-all font-black text-lg tracking-tighter uppercase italic placeholder:text-white/10"
                                value={selection.name}
                                onChange={(e) => setSelection({ ...selection, name: e.target.value })}
                              />
                            </div>
                            <div className="space-y-3">
                              <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] ml-2">Comms Index</label>
                              <input 
                                type="tel" 
                                placeholder="DEVICE NUMBER"
                                className="w-full px-8 py-6 rounded-3xl bg-white/[0.03] border-2 border-white/5 focus:border-neon-cyan focus:bg-white/[0.06] outline-none transition-all font-black text-lg tracking-tighter uppercase italic placeholder:text-white/10"
                                value={selection.phone}
                                onChange={(e) => setSelection({ ...selection, phone: e.target.value })}
                              />
                            </div>
                          </div>

                          <div className="glass p-6 rounded-3xl border border-white/5 flex items-start gap-6">
                            <div className="w-12 h-12 glass-cyan rounded-2xl flex items-center justify-center shrink-0 text-neon-cyan">
                              <MessageSquare size={24} />
                            </div>
                            <div>
                              <p className="text-[10px] font-black text-neon-cyan uppercase tracking-[0.3em] font-black leading-none">Status Link</p>
                              <p className="text-white/40 text-[11px] font-medium mt-1 leading-relaxed italic">Smart Slots will send a temporal confirmation and a burst alert 2 hours prior to execution.</p>
                            </div>
                          </div>

                          <button 
                            disabled={!selection.name || !selection.phone || isSubmitting}
                            onClick={handleFinalSubmit}
                            className="w-full bg-neon-cyan text-space-blue font-black py-6 rounded-3xl text-[10px] uppercase tracking-[0.5em] shadow-[0_0_50px_rgba(0,240,255,0.2)] disabled:opacity-10 hover:shadow-[0_0_100px_rgba(0,240,255,0.4)] transition-all"
                          >
                            {isSubmitting ? 'SYCHRONIZING...' : 'EXECUTE PROTOCOL'}
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

