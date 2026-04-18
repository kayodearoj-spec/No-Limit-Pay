import React from 'react';
import { QrCode, Link as LinkIcon, Smartphone, Building, RefreshCcw, Send, Check, Copy, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Payments() {
  const [activeMode, setActiveMode] = React.useState<'request' | 'bill'>('request');

  return (
    <div className="flex flex-col h-full bg-[#F9FAFB] px-6 pt-8 pb-12 overflow-y-auto scroller-hide">
      <header className="mb-8">
        <h2 className="text-2xl font-black text-text-main leading-tight">Payments</h2>
        <div className="flex bg-border-subtle p-1 rounded-2xl mt-6">
          <button 
            onClick={() => setActiveMode('request')}
            className={cn(
              "flex-1 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
              activeMode === 'request' ? "bg-white shadow-sm text-primary" : "text-text-muted"
            )}
          >
            Request
          </button>
          <button 
            onClick={() => setActiveMode('bill')}
            className={cn(
              "flex-1 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
              activeMode === 'bill' ? "bg-white shadow-sm text-primary" : "text-text-muted"
            )}
          >
            Bill Pay
          </button>
        </div>
      </header>

      {activeMode === 'request' ? <RequestSection /> : <BillPaySection />}
    </div>
  );
}

function RequestSection() {
  return (
    <div className="space-y-6">
      {/* QR Code Style Placeholder */}
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl flex flex-col items-center gap-6"
      >
        <div className="w-48 h-48 bg-slate-50 rounded-3xl flex items-center justify-center relative overflow-hidden group">
          <QrCode size={120} className="text-slate-900 opacity-80" />
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
        <div className="text-center space-y-2">
          <h3 className="font-bold text-xl text-slate-900">Your Payment QR</h3>
          <p className="text-slate-500 text-sm font-medium">Show this to get paid instantly</p>
        </div>
        <div className="flex gap-4 w-full">
          <button className="flex-1 bg-slate-50 text-slate-600 py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors">
            <Copy size={16} /> Copy
          </button>
          <button className="flex-1 bg-primary text-white py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-green-100">
            <Share2 size={16} /> Share
          </button>
        </div>
      </motion.div>

      {/* Other Request Methods */}
      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-8">Other Methods</h3>
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <MethodItem icon={<LinkIcon size={20} />} label="Payment Link" sub="Create a unique link" />
        <MethodItem icon={<Smartphone size={20} />} label="NFC Pay" sub="Tap to receive funds" />
        <MethodItem icon={<RefreshCcw size={20} />} label="Recurring" sub="Set up scheduled requests" />
      </div>
    </div>
  );
}

function BillPaySection() {
  return (
    <div className="space-y-6">
       <div className="grid grid-cols-2 gap-4">
          <ServiceCard icon={<Smartphone className="text-blue-500" />} label="Airtime" />
          <ServiceCard icon={<RefreshCcw className="text-green-500" />} label="Utilities" />
          <ServiceCard icon={<Building className="text-purple-500" />} label="Internet" />
          <ServiceCard icon={<Check className="text-orange-500" />} label="Subscriptions" />
       </div>
       
       <div className="bg-primary/5 p-6 rounded-[2rem] border border-primary/10 flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary text-white rounded-2xl">
              <RefreshCcw size={24} />
            </div>
            <div>
              <h4 className="font-bold text-slate-900">Upcoming Auto-pay</h4>
              <p className="text-sm text-slate-500 font-medium">Netflix & Spotify in 2 days</p>
            </div>
          </div>
          <button className="w-full bg-white text-primary py-3 rounded-2xl font-bold text-sm border border-primary/20">
            Manage Subscriptions
          </button>
       </div>
    </div>
  );
}

function MethodItem({ icon, label, sub }: { icon: React.ReactNode, label: string, sub: string }) {
  return (
    <button className="flex items-center justify-between w-full p-5 hover:bg-slate-50 transition-colors group border-b border-slate-50 last:border-0">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-slate-50 text-slate-500 rounded-2xl group-hover:bg-primary/10 group-hover:text-primary transition-colors">
          {icon}
        </div>
        <div className="text-left">
          <p className="font-bold text-slate-900">{label}</p>
          <p className="text-xs text-slate-400 font-medium">{sub}</p>
        </div>
      </div>
      <Check size={18} className="text-slate-200 group-hover:text-primary" />
    </button>
  );
}

function ServiceCard({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <button className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center gap-4 hover:border-primary/30 hover:shadow-md transition-all active:scale-95">
      <div className="p-4 bg-slate-50 rounded-2xl">
        {React.cloneElement(icon as React.ReactElement<any>, { size: 28 })}
      </div>
      <span className="font-bold text-slate-700 text-sm">{label}</span>
    </button>
  );
}
