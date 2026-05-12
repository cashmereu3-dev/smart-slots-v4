import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  CreditCard, 
  ArrowLeft, 
  Check, 
  Zap, 
  Clock, 
  ShieldCheck, 
  TrendingUp,
  AlertCircle,
  XCircle,
  RefreshCw,
  ArrowDown
} from 'lucide-react';
import { Link } from 'react-router-dom';

type BillingStatus = 'trialing' | 'active' | 'past_due' | 'cancelled';

export default function DashboardBilling() {
  const [status, setStatus] = useState<BillingStatus>('past_due');
  const [daysLeft] = useState(0); 

  const handleCancelSubscription = () => {
    if (confirm("Are you sure? Your profile will be hidden and customers can't book at the end of your billing cycle.")) {
      setStatus('cancelled');
    }
  };

  const nextChargeDate = "June 21, 2024";

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/dashboard" className="inline-flex items-center gap-3 text-white/40 hover:text-primary transition-colors mb-12 group uppercase font-black text-[10px] tracking-[0.2em]">
        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
        Dashboard
      </Link>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <h1 className="text-5xl font-black tracking-tighter uppercase">Billing & Plans</h1>
          <div className="flex items-center gap-3 mt-4">
            <p className="text-white/40 text-xs font-black uppercase tracking-widest">Plan Status</p>
            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
              status === 'active' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
              status === 'trialing' ? 'bg-primary/10 text-primary border-primary/20' :
              status === 'past_due' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
              'bg-white/5 text-white/50 border-white/10'
            }`}>
              {status === 'past_due' ? 'Overdue' : status}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 text-white/50 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em]">
          <ShieldCheck size={14} className="text-primary" />
          PCI Compliant
        </div>
      </div>

      <div className="space-y-10">
        {/* Trial Status Banner */}
        {status === 'trialing' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-primary p-10 rounded-[40px] text-black shadow-2xl shadow-primary/20 relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-black/10 rounded-xl flex items-center justify-center">
                  <Clock size={24} className="animate-pulse" />
                </div>
                <h2 className="text-2xl font-black uppercase tracking-tighter">Trial ends in {daysLeft} days</h2>
              </div>
              <p className="text-black/60 font-bold max-w-md mb-10 leading-relaxed">
                Your first automatic charge of <span className="font-black underline">$29.00</span> will happen on <span className="font-black text-black underline">{nextChargeDate}</span> at midnight.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-black text-white px-10 py-5 rounded-2xl font-black text-xs hover:bg-zinc-900 transition-all shadow-xl active:scale-95 uppercase tracking-widest">
                  Update Payment
                </button>
                <button 
                  onClick={handleCancelSubscription}
                  className="bg-black/5 text-black border border-black/10 px-8 py-5 rounded-2xl font-black text-xs hover:bg-black/10 transition-all uppercase tracking-widest"
                >
                  Cancel Trial
                </button>
              </div>
            </div>
            <Zap size={250} className="absolute -bottom-12 -right-12 text-black/5 rotate-12" />
          </motion.div>
        )}

        {status === 'cancelled' && (
          <div className="bg-[#1A0B0B] border border-red-500/20 p-12 rounded-[40px] text-center space-y-6 shadow-2xl shadow-red-900/10">
            <div className="w-20 h-20 bg-red-500/10 rounded-[30px] flex items-center justify-center mx-auto">
              <XCircle size={48} className="text-red-500" />
            </div>
            <h2 className="text-3xl font-black uppercase tracking-tighter">Subscription Cancelled</h2>
            <p className="text-red-400 font-medium max-w-sm mx-auto">
              Your profile is currently inactive and hidden from the public. Your card was not charged.
            </p>
            <button 
              onClick={() => setStatus('trialing')}
              className="inline-flex items-center gap-3 bg-red-600 text-white px-10 py-5 rounded-2xl font-black text-xs hover:bg-red-700 transition-all shadow-xl shadow-red-600/20 uppercase tracking-widest"
            >
              <RefreshCw size={18} />
              Restart subscription ($29)
            </button>
          </div>
        )}

        {status === 'past_due' && (
          <div className="bg-[#1A0B0B] border border-red-500/20 p-12 rounded-[40px] flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl shadow-red-900/10">
            <div className="flex items-center gap-8">
              <div className="w-24 h-24 bg-red-500/10 rounded-[32px] flex items-center justify-center shrink-0 border border-red-500/20">
                <AlertCircle className="text-red-500" size={42} />
              </div>
              <div>
                <p className="text-3xl font-black text-white uppercase tracking-tighter leading-none">PAST DUE — Action Required</p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="px-3 py-1 bg-red-500 text-white text-[10px] font-black rounded-lg uppercase tracking-widest">Amount owed: $29</span>
                </div>
                <p className="text-red-400 mt-4 font-medium leading-relaxed">Your profile is hidden from search and customers cannot book appointments until payment is successful.</p>
              </div>
            </div>
            <button className="bg-red-600 text-white px-12 py-6 rounded-2xl font-black text-xs hover:bg-red-700 transition-all shadow-2xl shadow-red-600/30 active:scale-95 whitespace-nowrap uppercase tracking-widest">
              Update Card
            </button>
          </div>
        )}

        {/* Plan Overview */}
        <div className="bg-zinc-900 p-12 rounded-[40px] border border-white/5 shadow-2xl md:grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-4 block">Current Plan</span>
            <h3 className="text-5xl font-black text-white mb-3 tracking-tighter leading-none">Professional</h3>
            <p className="text-white/40 font-medium mb-10">Unlimited bookings, members, and zero commissions.</p>
            
            <div className="space-y-5">
              {[
                "Unlimited Appointments",
                "Unlimited Staff Members",
                "No Booking Fees",
                "Branded Profile Page"
              ].map(feat => (
                <div key={feat} className="flex items-center gap-4 text-white/70 font-bold">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                    <Check size={14} strokeWidth={4} className="text-black" />
                  </div>
                  {feat}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 md:mt-0 p-10 rounded-[36px] bg-white/5 border border-white/5 text-center relative overflow-hidden group">
            <div className="inline-flex items-center gap-2 mb-6 relative z-10">
              <span className="text-white/30 font-black text-2xl mb-6">$</span>
              <span className="text-8xl font-black text-white tracking-tighter leading-none">29</span>
              <span className="text-white/30 font-black text-xl">/mo</span>
            </div>
            
            <div className="space-y-3 mb-10 relative z-10">
              {status === 'trialing' ? (
                <>
                  <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] leading-none mb-1">Status: FREE TRIAL</p>
                  <p className="text-lg text-white/50 font-black tracking-tight leading-none">Trial ends in <span className="text-white">{daysLeft} days</span></p>
                </>
              ) : status === 'active' ? (
                <>
                  <p className="text-[10px] font-black text-green-500 uppercase tracking-[0.2em] leading-none mb-1">Status: ACTIVE</p>
                  <p className="text-lg text-white font-black tracking-tight leading-none">Professional Subscription</p>
                </>
              ) : status === 'past_due' ? (
                <>
                  <p className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em] leading-none mb-1">Status: OVERDUE</p>
                  <p className="text-lg text-red-100 font-black tracking-tight leading-none">$29 Outstanding</p>
                </>
              ) : null}
              <p className="text-[10px] text-white/30 uppercase tracking-widest font-black pt-2">Next: {nextChargeDate}</p>
            </div>

            <div className="relative z-10">
              {status === 'trialing' ? (
                <button 
                  onClick={handleCancelSubscription}
                  className="w-full py-5 rounded-2xl font-black bg-white/5 text-red-400 border border-red-500/10 hover:bg-red-500/10 transition-all active:scale-95 text-[10px] uppercase tracking-widest"
                >
                  Cancel Trial
                </button>
              ) : status === 'active' ? (
                <div className="space-y-4">
                  <button className="w-full bg-primary text-black py-5 rounded-2xl font-black hover:bg-yellow-400 transition-all shadow-xl shadow-primary/10 active:scale-95 text-xs uppercase tracking-widest">
                    Update Card
                  </button>
                  <button 
                    onClick={handleCancelSubscription}
                    className="w-full py-4 rounded-xl font-black text-red-400 hover:bg-red-500/10 transition-all text-[10px] uppercase tracking-[0.2em]"
                  >
                    Cancel Subscription
                  </button>
                </div>
              ) : status === 'past_due' ? (
                <button className="w-full bg-red-600 text-white py-6 rounded-2xl font-black text-xs hover:bg-red-700 transition-all shadow-2xl shadow-red-600/20 active:scale-95 uppercase tracking-widest">
                  Pay $29 Now
                </button>
              ) : (
                <button className="w-full bg-white text-black py-5 rounded-2xl font-black hover:bg-zinc-200 transition-all shadow-xl active:scale-95 text-xs uppercase tracking-widest">
                  Manage Details
                </button>
              )}
            </div>
            <Zap size={200} className="absolute -bottom-12 -left-12 text-white/5 -rotate-12 group-hover:scale-110 transition-transform duration-1000" />
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-zinc-900 p-12 rounded-[40px] border border-white/5 shadow-2xl">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl font-black uppercase tracking-tighter flex items-center gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-white/30">
                <CreditCard size={20} />
              </div>
              Payment Method
            </h3>
            <button className="text-primary font-black text-[10px] uppercase tracking-widest hover:underline">+ Add New</button>
          </div>
          
          <div className="p-8 rounded-[32px] bg-white/5 border border-white/5 flex items-center justify-between group hover:border-white/10 transition-all">
            <div className="flex items-center gap-6">
              <div className="px-3 py-1.5 bg-white text-black font-black italic text-[11px] rounded-md tracking-tighter">
                VISA
              </div>
              <div>
                <p className="font-black text-xl tracking-tighter">•••• 4242</p>
                <p className="text-white/30 text-[10px] uppercase tracking-widest font-bold mt-1">Default • Authorized</p>
              </div>
            </div>
            <button className="px-5 py-2.5 rounded-xl bg-white/5 text-white/40 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all">Edit</button>
          </div>
        </div>

        {/* Invoice History */}
        <div className="bg-zinc-900 p-12 rounded-[40px] border border-white/5 shadow-2xl">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl font-black uppercase tracking-tighter">History</h3>
            <button className="text-white/30 font-black text-[10px] uppercase tracking-widest hover:text-white transition-colors">Download All</button>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-6 border-b border-white/5 last:border-0 group cursor-pointer hover:bg-white/5 -mx-4 px-4 rounded-2xl transition-all">
              <div>
                <p className="font-black text-lg tracking-tight mb-1">May 11, 2024</p>
                <p className="text-[10px] text-white/30 uppercase tracking-widest font-black">$1.00 Authorization</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-black uppercase tracking-widest px-4 py-2 bg-white/5 text-white/40 rounded-full border border-white/10 group-hover:border-primary/20 group-hover:text-primary transition-all">REFUNDED</span>
                <ArrowDown size={16} className="text-white/20 group-hover:text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
