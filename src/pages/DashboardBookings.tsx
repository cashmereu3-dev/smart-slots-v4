import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  User, 
  MoreVertical,
  X,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface Booking {
  id: string;
  client: string;
  service: string;
  time: string;
  date: string;
  duration: string;
  status: 'pending' | 'confirmed' | 'completed' | 'no-show' | 'cancelled';
}

const MOCK_BOOKINGS: Booking[] = [
  { id: '1', client: 'Alexandra Smith', service: 'Signature Glow Facial', date: '2024-05-11', time: '09:00 AM', duration: '60m', status: 'confirmed' },
  { id: '2', client: 'Jordan V.', service: 'Quick Glow Refresh', date: '2024-05-11', time: '10:30 AM', duration: '25m', status: 'confirmed' },
  { id: '3', client: 'Marcus Miller', service: 'Deep Tissue Enzyme Mask', date: '2024-05-11', time: '11:15 AM', duration: '75m', status: 'pending' },
  { id: '4', client: 'Sarah Chen', service: 'Hydra-Radiance', date: '2024-05-11', time: '01:00 PM', duration: '45m', status: 'completed' },
  { id: '5', client: 'Emma Wilson', service: 'Signature Glow Facial', date: '2024-05-12', time: '09:00 AM', duration: '60m', status: 'confirmed' },
];

export default function DashboardBookings() {
  const [view, setView] = useState<'day' | 'week' | 'month'>('day');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [bookings, setBookings] = useState(MOCK_BOOKINGS);

  const updateStatus = (id: string, newStatus: Booking['status']) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));
    setSelectedBooking(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <Link to="/dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mb-6 group">
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </Link>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Appointments</h1>
          <p className="text-slate-500">Manage your daily schedule and clients.</p>
        </div>
        
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl">
          {(['day', 'week', 'month'] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all uppercase tracking-wider ${
                view === v ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-12">
        {/* Calendar Nav */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-slate-900 text-lg">May 2024</h3>
              <div className="flex gap-1.5">
                <button className="p-2.5 bg-slate-50 border border-slate-100 hover:bg-slate-100 rounded-xl text-slate-400"><ChevronLeft size={16} /></button>
                <button className="p-2.5 bg-slate-50 border border-slate-100 hover:bg-slate-100 rounded-xl text-slate-400"><ChevronRight size={16} /></button>
              </div>
            </div>
            
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-300 mb-4 uppercase tracking-widest">
              <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: 31 }).map((_, i) => (
                <button 
                  key={i} 
                  className={`aspect-square flex items-center justify-center rounded-xl text-xs font-bold transition-all border ${
                    i + 1 === 11 ? 'bg-slate-900 border-slate-900 text-white shadow-md' : 'bg-transparent border-transparent hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm relative overflow-hidden">
            <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2 text-sm">
              <CalendarIcon size={14} className="text-orange-500" />
              Quick Tip
            </h4>
            <p className="text-slate-500 text-xs font-medium leading-relaxed">
              Click on any appointment to update its status or view customer information.
            </p>
          </div>
        </div>

        {/* Bookings List/Calendar View */}
        <div className="lg:col-span-3 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">
              {view === 'day' ? "Saturday, May 11" : view === 'week' ? "This Week" : "Monthly View"}
            </h2>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
              {bookings.length} Appointments Found
            </div>
          </div>

          <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-50">
            {bookings.length > 0 ? (
              bookings.map((booking) => (
                <div 
                  key={booking.id}
                  onClick={() => setSelectedBooking(booking)}
                  className="p-6 flex flex-col md:flex-row md:items-center justify-between hover:bg-slate-50 transition-all cursor-pointer group relative overflow-hidden"
                >
                  <div className="absolute inset-y-0 left-0 w-1 bg-orange-500 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
                  
                  <div className="flex items-center gap-8 mb-4 md:mb-0">
                    <div className="w-20 text-center">
                      <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1">
                        {booking.time.split(' ')[1]}
                      </p>
                      <p className="text-2xl font-black text-slate-900 tracking-tight leading-none group-hover:text-orange-500 transition-colors">
                        {booking.time.split(' ')[0]}
                      </p>
                    </div>
                    
                    <div className="h-12 w-px bg-slate-100 hidden md:block" />
                    
                    <div>
                      <h4 className="font-bold text-lg text-slate-900 mb-1">{booking.client}</h4>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-bold uppercase tracking-widest">
                        <span className="flex items-center gap-1.5"><Clock size={14}/> {booking.duration}</span>
                        <span className="w-1 h-1 bg-slate-200 rounded-full" />
                        <span>{booking.service}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                      booking.status === 'confirmed' ? 'bg-green-50 text-green-600 border-green-100' :
                      booking.status === 'pending' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                      booking.status === 'completed' ? 'bg-slate-100 text-slate-500 border-slate-200' :
                      'bg-red-50 text-red-600 border-red-100'
                    }`}>
                      {booking.status}
                    </span>
                    <button className="p-2 text-slate-200 hover:text-slate-900 transition-colors">
                      <MoreVertical size={20} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-24 text-center">
                <p className="text-slate-400 font-bold uppercase tracking-widest italic">No appointments for this period.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Booking Details Modal */}
      <AnimatePresence>
        {selectedBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBooking(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[40px] p-10 shadow-2xl space-y-8"
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${
                  selectedBooking.status === 'confirmed' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'
                }`}>
                  {selectedBooking.status} Booking
                </span>
                <button onClick={() => setSelectedBooking(null)} className="p-2 text-slate-400 hover:text-slate-900">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <User size={32} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight">{selectedBooking.client}</h2>
                    <p className="text-slate-500">{selectedBooking.service}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-3xl bg-slate-50 border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Time</p>
                    <p className="font-bold text-slate-900">{selectedBooking.time}</p>
                  </div>
                  <div className="p-4 rounded-3xl bg-slate-50 border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Duration</p>
                    <p className="font-bold text-slate-900">{selectedBooking.duration}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Manage Status</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => updateStatus(selectedBooking.id, 'completed')}
                      className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-green-500 text-white font-bold hover:bg-green-600 transition-all active:scale-95"
                    >
                      <CheckCircle2 size={18} />
                      Complete
                    </button>
                    <button 
                      onClick={() => updateStatus(selectedBooking.id, 'no-show')}
                      className="flex items-center justify-center gap-2 py-3.5 rounded-2xl border-2 border-slate-100 text-slate-600 font-bold hover:bg-slate-50 transition-all active:scale-95"
                    >
                      <AlertTriangle size={18} />
                      No-show
                    </button>
                  </div>
                  <button 
                    onClick={() => updateStatus(selectedBooking.id, 'cancelled')}
                    className="w-full py-3.5 text-red-500 font-bold text-sm hover:underline"
                  >
                    Cancel Appointment
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
