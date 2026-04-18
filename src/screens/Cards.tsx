import React from 'react';
import { Plus, Shield, Snowflake, Eye, CreditCard, ChevronRight, MoreHorizontal, Settings } from 'lucide-react';
import { motion } from 'motion/react';
import { cn, formatCurrency } from '../lib/utils';
import { Card } from '../types';

const MOCK_CARDS: Card[] = [
  {
    id: 'c1',
    type: 'virtual',
    provider: 'VISA',
    last4: '4221',
    expiry: '09/27',
    status: 'active',
    balance: 540.20,
    currency: 'USD'
  },
  {
    id: 'c2',
    type: 'physical',
    provider: 'MASTERCARD',
    last4: '8892',
    expiry: '12/26',
    status: 'frozen',
    balance: 1250.00,
    currency: 'GBP'
  }
];

export default function Cards() {
  const [cards, setCards] = React.useState(MOCK_CARDS);

  const toggleFreeze = (id: string) => {
    setCards(prev => prev.map(c => 
      c.id === id ? { ...c, status: c.status === 'frozen' ? 'active' : 'frozen' } : c
    ));
  };

  return (
    <div className="flex flex-col h-full bg-[#F9FAFB] px-6 pt-8 pb-12 overflow-y-auto scroller-hide">
      <header className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-black text-text-main leading-none">My Cards</h2>
        <button className="p-2 bg-accent-light text-primary rounded-xl hover:bg-primary/20 transition-colors">
          <Plus size={24} />
        </button>
      </header>

      {/* Cards List */}
      <div className="space-y-8">
        <div className="overflow-x-auto scroller-hide -mx-6 px-6">
          <div className="flex gap-6 w-max">
            {cards.map((card) => (
              <VirtualCard key={card.id} card={card} onToggleFreeze={() => toggleFreeze(card.id)} />
            ))}
          </div>
        </div>

        {/* Card Actions */}
        <div className="bg-white rounded-3xl p-2 border border-border-subtle shadow-sm">
          <CardActionItem icon={<Eye size={20} />} label="View Card Details" />
          <CardActionItem icon={<Shield size={20} />} label="Security Settings" />
          <CardActionItem icon={<Settings size={20} />} label="Limits & Controls" />
        </div>

        {/* Recent Card Activity */}
        <div className="space-y-4">
          <div className="flex justify-between items-center px-2">
            <h3 className="text-sm font-black text-text-muted uppercase tracking-[0.2em]">Recent Activity</h3>
            <button className="text-primary text-[10px] font-black uppercase tracking-widest">See all</button>
          </div>
          
          <div className="py-12 flex flex-col items-center justify-center bg-bg-app rounded-[2.5rem] border border-border-subtle italic text-text-muted text-xs font-semibold px-6 text-center">
            No recent card transactions recorded for your global accounts.
          </div>
        </div>
      </div>
    </div>
  );
}

function VirtualCard({ card, onToggleFreeze }: { card: Card, onToggleFreeze: () => void }) {
  const isFrozen = card.status === 'frozen';

  return (
    <div className={cn(
      "relative w-72 h-44 rounded-[2rem] p-6 flex flex-col justify-between overflow-hidden shadow-xl transition-all duration-500",
      isFrozen ? "bg-slate-400 grayscale" : "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900",
      "text-white"
    )}>
      {/* Gloss Effect */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors"></div>
      
      <div className="flex justify-between items-start z-10">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-60">
            {card.type} Card
          </p>
          <p className="font-bold text-lg mt-1">{card.provider}</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={onToggleFreeze}
            className={cn(
              "p-2 rounded-xl transition-colors",
              isFrozen ? "bg-white/20 text-white" : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
            )}
            title={isFrozen ? "Unfreeze" : "Freeze"}
          >
            <Snowflake size={18} className={isFrozen ? "fill-current" : ""} />
          </button>
        </div>
      </div>

      <div className="z-10">
        <p className="text-xl font-mono tracking-widest mb-2">
          •••• •••• •••• {card.last4}
        </p>
        <div className="flex justify-between items-end">
          <div>
            <p className="text-[10px] uppercase opacity-40 font-bold mb-0.5">Expiry</p>
            <p className="text-sm font-bold tracking-wider">{card.expiry}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase opacity-40 font-bold mb-0.5">Balance</p>
            <p className="text-sm font-bold">{formatCurrency(card.balance, card.currency)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CardActionItem({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <button className="flex items-center justify-between w-full p-4 hover:bg-slate-50 rounded-2xl transition-colors group">
      <div className="flex items-center gap-4">
        <div className="p-2.5 bg-slate-100 text-slate-600 rounded-xl group-hover:bg-primary/10 group-hover:text-primary transition-colors">
          {icon}
        </div>
        <span className="font-semibold text-slate-700">{label}</span>
      </div>
      <ChevronRight size={18} className="text-slate-300 group-hover:text-primary transition-colors" />
    </button>
  );
}
