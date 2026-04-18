import React from 'react';
import { Home, CreditCard, Users, Send, Settings, Bell, Search, Plus, ArrowUpRight, ArrowDownLeft, RefreshCcw, X, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn, formatCurrency } from './lib/utils';
import { ViewState } from './types';

// Components
import Dashboard from './screens/Dashboard';
import Transfer from './screens/Transfer';
import Cards from './screens/Cards';
import Recipients from './screens/Recipients';
import Payments from './screens/Payments';

export default function App() {
  const [activeTab, setActiveTab] = React.useState<ViewState>('home');

  const renderView = () => {
    switch (activeTab) {
      case 'home': return <Dashboard onTransfer={() => setActiveTab('transfer')} />;
      case 'transfer': return <Transfer onBack={() => setActiveTab('home')} />;
      case 'cards': return <Cards />;
      case 'recipients': return <Recipients />;
      case 'payments': return <Payments />;
      default: return <Dashboard onTransfer={() => setActiveTab('transfer')} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-bg-app max-w-md mx-auto relative overflow-hidden md:rounded-[40px] md:my-8 editoral-shadow border-8 border-text-main md:h-[800px]">
      {/* View Content */}
      <main className="flex-1 overflow-y-auto pb-24 scroller-hide">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="h-full"
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-border-subtle h-[70px] grid grid-cols-5 items-center px-2 z-50">
        <NavButton 
          active={activeTab === 'home'} 
          label="Home" 
          onClick={() => setActiveTab('home')} 
        />
        <NavButton 
          active={activeTab === 'cards'} 
          label="Cards" 
          onClick={() => setActiveTab('cards')} 
        />
        <NavButton 
          active={activeTab === 'transfer'} 
          label="Send" 
          onClick={() => setActiveTab('transfer')} 
          isSpecial
        />
        <NavButton 
          active={activeTab === 'recipients'} 
          label="Recipients" 
          onClick={() => setActiveTab('recipients')} 
        />
        <NavButton 
          active={activeTab === 'payments'} 
          label="Payments" 
          onClick={() => setActiveTab('payments')} 
        />
      </nav>
    </div>
  );
}

interface NavButtonProps {
  active: boolean;
  label: string;
  onClick: () => void;
  isSpecial?: boolean;
}

function NavButton({ active, label, onClick, isSpecial }: NavButtonProps) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center gap-1 transition-all",
        active ? "text-primary scale-110" : "text-text-muted hover:text-text-main",
        isSpecial && "bg-primary text-white w-12 h-12 rounded-2xl mx-auto shadow-lg shadow-green-100 -mt-2"
      )}
    >
      {!isSpecial && <span className="text-[10px] font-bold tracking-tight uppercase leading-none">{label}</span>}
      {isSpecial && <Send size={20} />}
    </button>
  );
}
