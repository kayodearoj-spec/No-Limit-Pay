import React from 'react';
import { Bell, TrendingUp, Send, Plus, ArrowDownLeft, X, ChevronRight, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { cn, formatCurrency } from '../lib/utils';
import { Wallet, Transaction } from '../types';
import AISpendingInsights from '../components/dashboard/AISpendingInsights';

interface DashboardProps {
  onTransfer: () => void;
}

const MOCK_WALLETS: Wallet[] = [
  { id: '1', currency: 'USD', balance: 12450.50, flag: '🇺🇸' },
  { id: '2', currency: 'GBP', balance: 3420.00, flag: '🇬🇧' },
  { id: '3', currency: 'NGN', balance: 2500000.00, flag: '🇳🇬' },
  { id: '4', currency: 'EUR', balance: 1200.00, flag: '🇪🇺' },
];

const MOCK_TRANSACTIONS: Transaction[] = []; // Starting with empty state as per prompt requirements

export default function Dashboard({ onTransfer }: DashboardProps) {
  const totalBalance = MOCK_WALLETS.reduce((acc, w) => acc + (w.currency === 'NGN' ? w.balance / 1500 : w.balance), 0);

  return (
    <div className="flex flex-col gap-6 px-6 pt-8 pb-12">
      {/* Top Section */}
      <header className="flex justify-between items-center">
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-border-subtle flex items-center justify-center font-bold text-text-muted text-sm border-2 border-white shadow-sm">
            JD
          </div>
          <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 border-2 border-bg-app rounded-full"></div>
        </div>

        <button className="bg-accent-light text-primary px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider active:scale-95 transition-transform shadow-sm">
          Earn $125
        </button>
      </header>

      {/* Balance Section */}
      <div className="space-y-1">
        <p className="text-text-muted text-sm font-semibold uppercase tracking-wider">Total Balance</p>
        <div className="flex items-center gap-4">
          <h1 className="text-[40px] font-black tracking-[-0.04em] text-text-main leading-tight">
            {formatCurrency(totalBalance, 'USD')}
          </h1>
          <TrendingUp size={24} className="text-text-muted opacity-40" />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-2.5">
        <QuickActionButton 
          icon={<Send size={18} />} 
          label="Send" 
          onClick={onTransfer}
          variant="primary"
        />
        <QuickActionButton 
          icon={<Plus size={18} />} 
          label="Add" 
          onClick={() => {}} 
          variant="soft"
        />
        <QuickActionButton 
          icon={<ArrowDownLeft size={18} />} 
          label="Request" 
          onClick={() => {}} 
          variant="soft"
        />
      </div>

      {/* Multi-Currency Wallets */}
      <div className="space-y-4">
        <div className="overflow-x-auto scroller-hide -mx-6 px-6">
          <div className="flex gap-4 w-max">
            {MOCK_WALLETS.map((wallet) => (
              <WalletCard key={wallet.id} wallet={wallet} />
            ))}
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <AISpendingInsights />

      {/* Transactions Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-extrabold text-text-main">Transactions</h3>
          <button className="text-primary text-xs font-extrabold uppercase tracking-wider hover:underline">See all</button>
        </div>

        {MOCK_TRANSACTIONS.length === 0 ? (
          <div className="py-12 flex flex-col items-center justify-center bg-bg-app rounded-3xl border border-border-subtle gap-3">
            <div className="text-3xl opacity-30">📂</div>
            <p className="text-text-muted text-sm font-semibold">No transactions yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Transactions list would go here */}
          </div>
        )}
      </div>

      {/* Explore Banner */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative rounded-3xl overflow-hidden p-6 bg-primary text-white shadow-lg overflow-hidden"
      >
        <div className="relative z-10 space-y-2">
          <h4 className="text-white text-lg font-black tracking-tight leading-none">No Limits</h4>
          <p className="text-white/90 text-xs font-semibold leading-relaxed max-w-[200px]">
            Send money globally in seconds with Zero hidden fees.
          </p>
        </div>
        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
      </motion.div>
    </div>
  );
}

function QuickActionButton({ icon, label, onClick, variant }: { icon: React.ReactNode, label: string, onClick: () => void, variant: 'primary' | 'soft' }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1.5 py-4 rounded-2xl transition-all active:scale-95 text-[11px] font-extrabold uppercase tracking-widest",
        variant === 'primary' ? "bg-primary text-white shadow-md shadow-green-100" : "bg-accent-light text-primary"
      )}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function WalletCard({ wallet }: { wallet: Wallet }) {
  return (
    <div className="bg-[#F3F4F6] rounded-2xl p-4 w-32 space-y-4 hover:bg-slate-200 transition-colors cursor-pointer group shrink-0">
      <div className="text-2xl">{wallet.flag}</div>
      <div className="space-y-0.5">
        <p className="text-text-muted text-[10px] font-extrabold uppercase tracking-[0.08em]">{wallet.currency}</p>
        <p className="text-text-main font-bold text-sm">
          {formatCurrency(wallet.balance, wallet.currency)}
        </p>
      </div>
    </div>
  );
}
