
import React from 'react';
import { PlanConfig, PlanTier } from '../types';
import { ChevronLeft, Check, X, ShieldCheck, Zap } from 'lucide-react';

interface PlanManagementProps {
  plans: PlanConfig[];
  onUpdatePlans: (plans: PlanConfig[]) => void;
  onBack: () => void;
}

export const PlanManagement: React.FC<PlanManagementProps> = ({ plans, onUpdatePlans, onBack }) => {
  const updatePrice = (tier: PlanTier, price: number) => {
    const newPlans = plans.map(p => p.tier === tier ? { ...p, price } : p);
    onUpdatePlans(newPlans);
  };

  const getTierColor = (tier: PlanTier) => {
    switch (tier) {
      case 'DIAMOND': return 'bg-slate-900 text-white';
      case 'PLATINUM': return 'bg-slate-700 text-white';
      case 'GOLD': return 'bg-amber-500 text-white';
      default: return 'bg-white text-slate-600 border border-slate-200';
    }
  };

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-500">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-full"><ChevronLeft size={24} /></button>
        <h2 className="text-xl font-bold text-slate-800">Business Management</h2>
      </div>

      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-6 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2"><Zap size={20} className="text-yellow-400 fill-yellow-400" /><h3 className="font-black uppercase text-xs tracking-widest">Revenue Center</h3></div>
          <p className="text-2xl font-black">Configure seus Planos</p>
          <p className="text-[10px] mt-2 opacity-80 uppercase tracking-tighter font-bold">A liberação de níveis e recursos é atrelada ao Tier selecionado.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {plans.map((plan) => (
          <div key={plan.tier} className={`p-6 rounded-[2rem] shadow-xl flex flex-col justify-between gap-6 transition-all ${getTierColor(plan.tier)}`}>
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-80">{plan.label}</span>
                <div className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full backdrop-blur-md">
                   <span className="text-[10px] font-bold">R$</span>
                   <input type="number" value={plan.price} onChange={(e) => updatePrice(plan.tier, Number(e.target.value))} className="bg-transparent border-none w-16 text-sm font-black focus:outline-none" />
                </div>
              </div>
              <div className="space-y-2">
                <FeatureItem label="Níveis Intermediários" active={plan.features.maxLevelCategory !== 'INICIANTE'} />
                <FeatureItem label="Níveis Advanced" active={plan.features.maxLevelCategory === 'AVANCADO'} />
                <FeatureItem label="Direct Chat" active={plan.features.hasChat} />
                <FeatureItem label="Video Library" active={plan.features.hasVideo} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const FeatureItem = ({ label, active }: { label: string, active: boolean }) => (
  <div className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-tight ${active ? 'opacity-100' : 'opacity-30'}`}>
    {active ? <Check size={12} strokeWidth={4} /> : <X size={12} strokeWidth={4} />}
    {label}
  </div>
);
