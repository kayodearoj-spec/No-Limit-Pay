import React from 'react';
import { ChevronLeft, ArrowDownUp, Info, Zap, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { cn, formatCurrency } from '../lib/utils';
import ExchangeGraph from '../components/transfer/ExchangeGraph';

interface TransferProps {
  onBack: () => void;
}

export default function Transfer({ onBack }: TransferProps) {
  const [amount, setAmount] = React.useState('100.00');
  const [targetCurrency, setTargetCurrency] = React.useState('NGN');
  
  const rate = 1540.25;
  const converted = (parseFloat(amount) || 0) * rate;

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <header className="flex items-center gap-4 px-6 pt-8 pb-4">
        <button 
          onClick={onBack}
          className="p-2 rounded-full hover:bg-slate-100 text-text-muted transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-xl font-black text-text-main">Send Money</h2>
      </header>

      <div className="flex-1 overflow-y-auto px-6 pb-12 space-y-8 scroller-hide">
        {/* Graph Section */}
        <div className="space-y-1">
          <p className="text-text-muted text-[10px] font-extrabold uppercase tracking-widest">Exchange Rate</p>
          <h3 className="text-2xl font-black text-text-main">1 USD = 1,550 NGN</h3>
          <ExchangeGraph />
        </div>

        {/* Calculator Section */}
        <div className="space-y-0 relative">
          {/* Base Input */}
          <div className="bg-white p-5 rounded-2xl border border-border-subtle shadow-sm relative z-0">
            <div className="mb-2">
              <span className="text-text-muted text-[11px] font-extrabold uppercase tracking-widest">You Send</span>
            </div>
            <div className="flex justify-between items-center">
              <input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="bg-transparent text-2xl font-black text-text-main focus:outline-none w-1/2"
                placeholder="0.00"
              />
              <button className="flex items-center gap-1.5 font-extrabold text-sm text-text-main">
                <span>🇺🇸 USD ▾</span>
              </button>
            </div>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center -my-3.5 relative z-10">
            <button className="bg-primary text-white w-9 h-9 flex items-center justify-center rounded-full shadow-lg border-4 border-bg-app active:rotate-180 transition-all duration-300">
              <ArrowDownUp size={16} />
            </button>
          </div>

          {/* Target Input */}
          <div className="bg-white p-5 rounded-2xl border border-border-subtle shadow-sm relative z-0">
            <div className="mb-2">
              <span className="text-text-muted text-[11px] font-extrabold uppercase tracking-widest">Recipient Gets</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="text-2xl font-black text-text-main w-1/2">
                {converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <button className="flex items-center gap-1.5 font-extrabold text-sm text-text-main">
                <span>🇳🇬 NGN ▾</span>
              </button>
            </div>
          </div>
        </div>

        {/* Fees & Info */}
        <div className="mt-6 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-text-muted">Fee (0.5%)</span>
            <span className="text-xs font-black text-text-main">$5.00</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-text-muted">Delivery</span>
            <span className="text-xs font-extrabold text-primary uppercase tracking-wider">In seconds</span>
          </div>
        </div>

        {/* CTA */}
        <button className="w-full bg-primary text-white py-5 rounded-2xl font-black text-lg shadow-lg shadow-green-100 active:scale-[0.98] transition-all">
          Send Money
        </button>
      </div>
    </div>
  );
}
