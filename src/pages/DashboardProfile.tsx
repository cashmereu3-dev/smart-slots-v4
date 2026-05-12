import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Camera, 
  Clock, 
  MapPin, 
  Phone, 
  User, 
  Save, 
  ArrowLeft,
  Palette,
  Check
} from 'lucide-react';
import { Link } from 'react-router-dom';

const THEMES = [
  { id: 'orange', name: 'Original Orange', color: 'bg-orange-500' },
  { id: 'blue', name: 'Ocean Blue', color: 'bg-blue-600' },
  { id: 'deep-slate', name: 'Deep Slate', color: 'bg-slate-900' },
];

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function DashboardProfile() {
  const [formData, setFormData] = useState({
    name: 'Glow Skin Studio',
    phone: '+1 (212) 555-0198',
    address: '123 Aesthetic Way, Design District, NY 10013',
    description: 'Boutique skincare studio specializing in advanced facials and aesthetic treatments.',
    theme: 'orange'
  });

  const [hours, setHours] = useState(
    DAYS.map(day => ({ 
      day, 
      open: '09:00', 
      close: '18:00', 
      isClosed: day === 'Sunday' 
    }))
  );

  const [logo, setLogo] = useState<string | null>("https://picsum.photos/seed/logo/200/200");
  const [cover, setCover] = useState<string | null>("https://picsum.photos/seed/spa/1920/1080");

  const handleToggleClosed = (index: number) => {
    const newHours = [...hours];
    newHours[index].isClosed = !newHours[index].isClosed;
    setHours(newHours);
  };

  const handleTimeChange = (index: number, field: 'open' | 'close', value: string) => {
    const newHours = [...hours];
    newHours[index][field] = value;
    setHours(newHours);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <Link to="/dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mb-8 group">
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </Link>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight">Business Profile</h1>
          <p className="text-slate-500">How your business appears to clients.</p>
        </div>
        <button className="flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg active:scale-95">
          <Save size={18} />
          Save Changes
        </button>
      </div>

      <div className="space-y-8">
        {/* General Information */}
        <section className="bg-white p-8 md:p-10 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <User size={20} className="text-slate-400" />
            General Information
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Business Name</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-slate-900 focus:bg-white outline-none transition-all font-medium"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Phone Number</label>
              <input 
                type="tel" 
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-slate-900 focus:bg-white outline-none transition-all font-medium"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Address</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-slate-900 focus:bg-white outline-none transition-all font-medium"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Business Description</label>
            <textarea 
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-slate-900 focus:bg-white outline-none transition-all font-medium resize-none"
            />
          </div>
        </section>

        {/* Media Assets */}
        <section className="bg-white p-8 md:p-10 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <Camera size={20} className="text-slate-400" />
            Media & Assets
          </h3>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 ml-1">Business Logo</label>
              <div className="relative group w-32 h-32">
                <div className="w-full h-full rounded-3xl bg-slate-50 border-2 border-slate-100 overflow-hidden flex items-center justify-center">
                  {logo ? (
                    <img src={logo} className="w-full h-full object-cover" />
                  ) : (
                    <Camera size={24} className="text-slate-300" />
                  )}
                </div>
                <button className="absolute -bottom-2 -right-2 p-2 bg-slate-900 rounded-xl shadow-lg text-white hover:scale-110 transition-transform">
                  <Camera size={16} />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 ml-1">Cover Image</label>
              <div className="relative group aspect-video">
                <div className="w-full h-full rounded-3xl bg-slate-50 border-2 border-slate-100 overflow-hidden flex items-center justify-center">
                  {cover ? (
                    <img src={cover} className="w-full h-full object-cover" />
                  ) : (
                    <Camera size={32} className="text-slate-300" />
                  )}
                </div>
                <button className="absolute bottom-4 right-4 px-4 py-2 bg-white/90 backdrop-blur rounded-xl text-slate-900 font-bold text-xs flex items-center gap-2 hover:bg-white transition-all shadow-sm">
                  <Camera size={14} />
                  Change Cover
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Business Hours */}
        <section className="bg-white p-8 md:p-10 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <Clock size={20} className="text-slate-400" />
            Business Hours
          </h3>

          <div className="space-y-3">
            {hours.map((day, idx) => (
              <div key={day.day} className={`flex flex-col md:flex-row md:items-center justify-between p-4 rounded-2xl transition-all ${day.isClosed ? 'bg-slate-50 opacity-60' : 'bg-white border border-slate-100 hover:border-slate-200'}`}>
                <div className="w-32 mb-2 md:mb-0">
                  <h4 className="font-bold text-slate-900">{day.day}</h4>
                </div>
                
                <div className="flex-1 flex flex-wrap items-center gap-4 mb-4 md:mb-0">
                  {!day.isClosed && (
                    <div className="flex items-center gap-3">
                      <input 
                        type="time" 
                        value={day.open} 
                        onChange={(e) => handleTimeChange(idx, 'open', e.target.value)}
                        className="px-3 py-2 rounded-lg bg-slate-50 border-transparent focus:border-slate-900 focus:bg-white outline-none font-bold text-sm"
                      />
                      <span className="text-slate-400 font-bold text-xs">TO</span>
                      <input 
                        type="time" 
                        value={day.close} 
                        onChange={(e) => handleTimeChange(idx, 'close', e.target.value)}
                        className="px-3 py-2 rounded-lg bg-slate-50 border-transparent focus:border-slate-900 focus:bg-white outline-none font-bold text-sm"
                      />
                    </div>
                  )}
                </div>

                <button 
                  onClick={() => handleToggleClosed(idx)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    day.isClosed 
                    ? 'bg-slate-900 text-white' 
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  {day.isClosed ? 'Closed' : 'Open'}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Theme Picker */}
        <section className="bg-white p-8 md:p-10 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <Palette size={20} className="text-slate-400" />
            Accents & Theme
          </h3>

          <div className="flex flex-wrap gap-8">
            {[
              { id: 'orange', name: 'Original Orange', color: 'bg-orange-500' },
              { id: 'blue', name: 'Ocean Blue', color: 'bg-blue-600' },
              { id: 'deep-slate', name: 'Deep Slate', color: 'bg-slate-900' },
            ].map((theme) => (
              <button 
                key={theme.id}
                onClick={() => setFormData({...formData, theme: theme.id})}
                className="flex flex-col items-center gap-3 group"
              >
                <div className={`w-16 h-16 rounded-2xl ${theme.color} flex items-center justify-center transition-all ${
                  formData.theme === theme.id ? 'scale-110 shadow-lg ring-4 ring-slate-100' : 'opacity-40 grayscale group-hover:opacity-100 group-hover:grayscale-0'
                }`}>
                  {formData.theme === theme.id && <Check className="text-white" size={24} />}
                </div>
                <span className={`text-xs font-bold transition-colors ${
                  formData.theme === theme.id ? 'text-slate-900' : 'text-slate-400'
                }`}>{theme.name}</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-12 flex items-center justify-center">
        <button className="flex items-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-[24px] font-bold text-lg hover:bg-slate-800 transition-all shadow-xl active:scale-95 group">
          <Save size={24} className="group-hover:rotate-12 transition-transform" />
          Save Profile
        </button>
      </div>
    </div>
  );
}
