import React from 'react';
import { Sparkles, Loader2, BrainCircuit } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { motion } from 'motion/react';

export default function AISpendingInsights() {
  const [insight, setInsight] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const generateInsight = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "You are a friendly financial AI assistant. Give a short, 1-2 sentence positive spending insight or tip for a user who mainly spends on subscriptions and international transfers. Keep it concise, professional and encouraging for a fintech app named 'No Limit Pay'.",
      });
      setInsight(response.text || "Your spending is well-balanced. Consider setting up auto-conversion to save on future transfers!");
    } catch (error) {
      console.error("AI Insight Error:", error);
      setInsight("Maximize your global reach with No Limit Pay's real-time exchange rates.");
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    generateInsight();
  }, []);

  return (
    <div className="bg-white rounded-[2rem] p-6 border border-border-subtle relative overflow-hidden group shadow-sm">
      <div className="absolute top-0 right-0 w-24 h-24 bg-accent-light rounded-bl-full opacity-30 group-hover:opacity-50 transition-all"></div>
      
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-accent-light rounded-xl">
          <BrainCircuit size={18} className="text-primary" />
        </div>
        <h4 className="font-black text-text-main text-xs uppercase tracking-[0.15em] flex items-center gap-2">
          AI INSIGHTS
          <Sparkles size={12} className="text-primary fill-primary" />
        </h4>
      </div>

      <div className="min-h-[44px] flex items-center pr-12">
        {loading ? (
          <div className="flex items-center gap-2 text-text-muted text-[11px] font-bold uppercase tracking-widest animate-pulse">
            <Loader2 size={14} className="animate-spin text-primary" />
            Analyzing patterns...
          </div>
        ) : (
          <motion.p 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-text-muted text-[13px] leading-tight font-bold"
          >
            {insight}
          </motion.p>
        )}
      </div>

      <button 
        onClick={generateInsight}
        disabled={loading}
        className="mt-4 text-[10px] font-black text-primary uppercase tracking-[0.2em] hover:underline disabled:opacity-50"
      >
        Refresh Tip
      </button>
    </div>
  );
}
