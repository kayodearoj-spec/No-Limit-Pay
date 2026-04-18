import React from 'react';
import { Search, Plus, Star, Phone, Mail, Globe, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

const FAVORITES = [
  { id: '1', name: 'Alex Johnson', avatar: 'https://picsum.photos/seed/a1/100/100', initials: 'AJ' },
  { id: '2', name: 'Sarah Williams', avatar: 'https://picsum.photos/seed/a2/100/100', initials: 'SW' },
  { id: '3', name: 'Michael Chen', avatar: 'https://picsum.photos/seed/a3/100/100', initials: 'MC' },
  { id: '4', name: 'Ebuka Obi', avatar: 'https://picsum.photos/seed/a4/100/100', initials: 'EO' },
];

const RECIPIENTS = [
  { id: '5', name: 'Amaka Eze', type: 'Local', lastSent: '2 days ago' },
  { id: '6', name: 'David Smith', type: 'International', lastSent: '1 week ago' },
  { id: '7', name: 'Cloud Tech Ltd', type: 'Business', lastSent: '3 weeks ago' },
  { id: '8', name: 'Emma Watson', type: 'International', lastSent: '1 month ago' },
];

export default function Recipients() {
  return (
    <div className="flex flex-col h-full bg-[#F9FAFB] px-6 pt-8 pb-12 overflow-y-auto scroller-hide">
      <header className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-black text-text-main leading-none">Recipients</h2>
        <button className="p-2 bg-accent-light text-primary rounded-xl">
          <Plus size={24} />
        </button>
      </header>

      {/* Search */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
        <input 
          type="text" 
          placeholder="Search name, email, or handle"
          className="w-full bg-white border border-border-subtle py-4 pl-12 pr-4 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all font-bold text-text-main text-sm"
        />
      </div>

      {/* Favorites */}
      <div className="mb-8 overflow-hidden">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Favorites</h3>
        </div>
        <div className="flex gap-4 overflow-x-auto scroller-hide -mx-6 px-6">
          {FAVORITES.map(fav => (
            <button key={fav.id} className="flex flex-col items-center gap-2 group min-w-[70px]">
              <div className="w-16 h-16 rounded-full border-2 border-white bg-slate-200 overflow-hidden shadow-sm group-active:scale-95 transition-all">
                <img src={fav.avatar} alt={fav.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <span className="text-[11px] font-bold text-slate-700 text-center">{fav.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        <CategoryButton icon={<Globe size={20} />} label="International" count={12} />
        <CategoryButton icon={<Phone size={20} />} label="Local Contacts" count={45} />
      </div>

      {/* Recent Recipients */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Recent</h3>
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          {RECIPIENTS.map((rec, idx) => (
            <button key={rec.id} className={cn(
              "flex items-center justify-between w-full p-4 hover:bg-slate-50 transition-colors group",
              idx !== RECIPIENTS.length - 1 && "border-bottom border-slate-50"
            )}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500 font-bold group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  {rec.name.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="font-bold text-slate-900">{rec.name}</p>
                  <p className="text-xs text-slate-400 font-medium">{rec.type} • {rec.lastSent}</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-slate-300 group-hover:text-primary" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function CategoryButton({ icon, label, count }: { icon: React.ReactNode, label: string, count: number }) {
  return (
    <button className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-3 hover:bg-slate-50 transition-colors group text-left">
      <div className="p-2.5 bg-slate-50 text-slate-500 rounded-2xl w-fit group-hover:bg-primary/10 group-hover:text-primary transition-colors">
        {icon}
      </div>
      <div>
        <p className="font-bold text-slate-900">{label}</p>
        <p className="text-xs text-slate-400 font-medium">{count} recipients</p>
      </div>
    </button>
  );
}
