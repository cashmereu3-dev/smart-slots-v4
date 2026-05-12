import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Clock, 
  DollarSign, 
  Search,
  MoreVertical,
  ArrowLeft,
  Settings2,
  Check
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface Service {
  id: string;
  name: string;
  duration: string;
  price: string;
  isActive: boolean;
}

export default function DashboardServices() {
  const [services, setServices] = useState<Service[]>([
    { id: '1', name: 'Signature Glow Facial', duration: '60', price: '120', isActive: true },
    { id: '2', name: 'Hydra-Radiance Treatment', duration: '45', price: '95', isActive: true },
    { id: '3', name: 'Deep Tissue Enzyme Mask', duration: '75', price: '150', isActive: true },
    { id: '4', name: 'Quick Glow Refresh', duration: '25', price: '55', isActive: false },
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [newService, setNewService] = useState({ name: '', duration: '', price: '' });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const id = Math.random().toString(36).substr(2, 9);
    setServices([...services, { ...newService, id, isActive: true }]);
    setNewService({ name: '', duration: '', price: '' });
    setIsAdding(false);
  };

  const toggleActive = (id: string) => {
    setServices(services.map(s => s.id === id ? { ...s, isActive: !s.isActive } : s));
  };

  const deleteService = (id: string) => {
    setServices(services.filter(s => s.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <Link to="/dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mb-8 group">
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </Link>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight">Services</h1>
          <p className="text-slate-500">Manage your service menu, pricing, and durations.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg active:scale-95"
        >
          <Plus size={18} />
          Add New Service
        </button>
      </div>

      {/* Search & Filters */}
      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search services..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-transparent rounded-2xl outline-none focus:bg-white focus:border-slate-200 transition-all"
          />
        </div>
        <button className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-900 transition-colors">
          <Settings2 size={20} />
        </button>
      </div>

      {/* Services List */}
      <div className="space-y-4">
        {services.map((service) => (
          <motion.div 
            layout
            key={service.id}
            className={`bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between transition-all group ${!service.isActive ? 'opacity-60 grayscale' : ''}`}
          >
            <div className="flex items-center gap-6">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${service.isActive ? 'bg-orange-50 text-orange-500' : 'bg-slate-100 text-slate-400'}`}>
                <Clock size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg leading-tight">{service.name}</h3>
                <div className="flex items-center gap-4 text-sm text-slate-500 mt-1 uppercase tracking-widest font-bold text-[10px]">
                  <span className="flex items-center gap-1"><Clock size={14} /> {service.duration} mins</span>
                  <span className="text-slate-300">/</span>
                  <span className="flex items-center gap-1 text-slate-900 font-black"><DollarSign size={14} /> {service.price}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => toggleActive(service.id)}
                className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                  service.isActive 
                  ? 'bg-green-50 text-green-600 border border-green-100' 
                  : 'bg-slate-100 text-slate-400'
                }`}
              >
                {service.isActive ? 'Active' : 'Inactive'}
              </button>
              
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                  <Edit3 size={18} />
                </button>
                <button 
                  onClick={() => deleteService(service.id)}
                  className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              
              <button className="p-2 text-slate-300 hover:text-slate-900 transition-colors">
                <MoreVertical size={20} />
              </button>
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
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">New Service</h2>
              
              <form onSubmit={handleAdd} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Service Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. Deluxe Facial"
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-slate-900 focus:bg-white outline-none transition-all font-medium"
                    value={newService.name}
                    onChange={e => setNewService({...newService, name: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Duration (mins)</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        required
                        type="number" 
                        placeholder="60"
                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-slate-900 focus:bg-white outline-none transition-all font-medium"
                        value={newService.duration}
                        onChange={e => setNewService({...newService, duration: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Price ($)</label>
                    <div className="relative">
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        required
                        type="number" 
                        placeholder="0.00"
                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-slate-900 focus:bg-white outline-none transition-all font-medium"
                        value={newService.price}
                        onChange={e => setNewService({...newService, price: e.target.value})}
                      />
                    </div>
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
                    Save Service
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
