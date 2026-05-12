import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  Mail, 
  ArrowLeft,
  Search,
  Check,
  X,
  UserPlus,
  ShieldCheck,
  Lock
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface Service {
  id: string;
  name: string;
}

interface Staff {
  id: string;
  name: string;
  email: string;
  color: string;
  serviceIds: string[];
}

const COLORS = [
  'bg-orange-500', 'bg-blue-500', 'bg-green-500', 
  'bg-purple-500', 'bg-pink-500', 'bg-yellow-500', 
  'bg-cyan-500', 'bg-emerald-500', 'bg-indigo-500'
];

const MOCK_SERVICES = [
  { id: '1', name: 'Signature Glow Facial' },
  { id: '2', name: 'Hydra-Radiance Treatment' },
  { id: '3', name: 'Deep Tissue Enzyme Mask' },
  { id: '4', name: 'Quick Glow Refresh' },
];

export default function DashboardStaff() {
  const [staff, setStaff] = useState<Staff[]>([
    { id: '1', name: 'Sarah J.', email: 'sarah@glowstudio.com', color: 'bg-orange-500', serviceIds: ['1', '2', '4'] },
    { id: '2', name: 'Michael T.', email: 'michael@glowstudio.com', color: 'bg-blue-500', serviceIds: ['1', '3'] },
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [newStaff, setNewStaff] = useState({ name: '', email: '', color: COLORS[0], serviceIds: [] as string[] });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const id = Math.random().toString(36).substr(2, 9);
    setStaff([...staff, { ...newStaff, id }]);
    setNewStaff({ name: '', email: '', color: COLORS[0], serviceIds: [] });
    setIsAdding(false);
  };

  const toggleService = (staffId: string, serviceId: string) => {
    setStaff(prev => prev.map(s => {
      if (s.id !== staffId) return s;
      const exists = s.serviceIds.includes(serviceId);
      return {
        ...s,
        serviceIds: exists 
          ? s.serviceIds.filter(id => id !== serviceId) 
          : [...s.serviceIds, serviceId]
      };
    }));
  };

  const deleteStaff = (id: string) => {
    setStaff(prev => prev.filter(s => s.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <Link to="/dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mb-8 group">
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </Link>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight">Staff Management</h1>
          <p className="text-slate-500">Manage your team and their service permissions.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg active:scale-95"
        >
          <UserPlus size={18} />
          Add Staff Member
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {staff.map((member) => (
          <motion.div 
            layout
            key={member.id}
            className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className={`p-8 ${member.color} relative`}>
              <div className="absolute top-8 right-8 flex gap-2">
                <button 
                  onClick={() => deleteStaff(member.id)}
                  className="p-2 bg-white/20 backdrop-blur-md rounded-xl text-white hover:bg-red-500/80 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              <div className="w-20 h-20 bg-white p-1 rounded-3xl shadow-xl mb-4">
                <div className={`w-full h-full rounded-[20px] flex items-center justify-center text-3xl font-black text-white ${member.color}`}>
                  {member.name.charAt(0)}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white">{member.name}</h3>
              <p className="text-white/80 flex items-center gap-2 text-sm mt-1">
                <Mail size={14} />
                {member.email}
              </p>
            </div>

            {/* Services Permission */}
            <div className="p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900 flex items-center gap-2 uppercase tracking-widest text-xs">
                  <ShieldCheck size={14} className="text-slate-400" />
                  Authorized Services
                </h4>
                <p className="text-xs font-bold text-slate-400">{member.serviceIds.length} Assigned</p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {MOCK_SERVICES.map(service => {
                  const isAssigned = member.serviceIds.includes(service.id);
                  return (
                    <button 
                      key={service.id}
                      onClick={() => toggleService(member.id, service.id)}
                      className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all border-2 ${
                        isAssigned 
                        ? 'bg-slate-900 border-slate-900 text-white shadow-md' 
                        : 'border-slate-100 text-slate-400 hover:border-slate-300'
                      }`}
                    >
                      {service.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdding(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[40px] p-10 shadow-2xl space-y-8"
            >
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Add Staff Member</h2>
              
              <form onSubmit={handleAdd} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. John Doe"
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-slate-900 focus:bg-white outline-none transition-all font-medium"
                    value={newStaff.name}
                    onChange={e => setNewStaff({...newStaff, name: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Email Address</label>
                  <input 
                    required
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-slate-900 focus:bg-white outline-none transition-all font-medium"
                    value={newStaff.email}
                    onChange={e => setNewStaff({...newStaff, email: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Calendar Color</label>
                  <div className="flex flex-wrap gap-3">
                    {COLORS.map(color => (
                        <button 
                        key={color}
                        type="button"
                        onClick={() => setNewStaff({...newStaff, color})}
                        className={`w-10 h-10 rounded-xl transition-all ${color} ${
                          newStaff.color === color ? 'ring-4 ring-slate-900 ring-offset-2' : ''
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setIsAdding(false)}
                    className="flex-1 px-8 py-4 rounded-2xl font-bold bg-slate-50 text-slate-600 hover:bg-slate-100 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg flex items-center justify-center gap-2"
                  >
                    <Check size={20} />
                    Add Staff
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
