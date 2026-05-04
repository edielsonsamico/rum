
import React, { useState } from 'react';
import { PersonalTrainer, Student, PlanConfig, TrainerCategory } from '../types';
import { ChevronLeft, ShieldCheck, Lock, CheckCircle2, MapPin, Video, Users, Save } from 'lucide-react';

interface TrainerSelectionProps {
  student: Student;
  trainers: PersonalTrainer[];
  planConfig: PlanConfig;
  onSave: (personalIds: string[]) => void;
  onBack: () => void;
}

export const TrainerSelection: React.FC<TrainerSelectionProps> = ({ student, trainers, planConfig, onSave, onBack }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(student.personalIds || []);

  const categoryLabels: Record<TrainerCategory, { name: string, color: string }> = {
    'GUIA_DO_CAIS': { name: 'Guia do Cais', color: 'bg-orange-100 text-orange-600' },
    'MESTRE_DO_MANGUE': { name: 'Mestre do Mangue', color: 'bg-emerald-100 text-emerald-600' },
    'CAPITAO_DO_ARRECIFE': { name: 'Capitão do Arrecife', color: 'bg-cyan-100 text-cyan-600' },
    'LENDA_DA_ORLA': { name: 'Lenda da Orla', color: 'bg-slate-900 text-white' }
  };

  const isAllowed = (category: TrainerCategory) => planConfig.allowedTrainerCategories.includes(category);

  const toggleTrainer = (trainer: PersonalTrainer) => {
    if (!isAllowed(trainer.category)) return;
    
    setSelectedIds(prev => {
      const isSelected = prev.includes(trainer.id);
      if (isSelected) {
        return prev.filter(id => id !== trainer.id);
      }
      if (prev.length >= 3) {
        alert("🚨 Limite atingido! Cada aluno pode ter no máximo 3 treinadores em seu squad.");
        return prev;
      }
      return [...prev, trainer.id];
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-40">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-xl font-bold text-slate-800 tracking-tight text-balance">Gerenciar Líderes de Squad</h2>
      </div>

      <div className="bg-slate-900 p-7 rounded-[3rem] text-white shadow-xl relative overflow-hidden">
         <div className="absolute right-[-20%] top-[-20%] opacity-10"><Users size={150} /></div>
         <div className="relative z-10 space-y-2">
            <h4 className="text-2xl font-black tracking-tighter leading-none italic uppercase">Monte seu Squad</h4>
            <p className="text-[10px] text-orange-400 font-black uppercase tracking-widest leading-none">Status: {selectedIds.length}/3 Selecionados</p>
         </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {trainers.map(trainer => {
          const allowed = isAllowed(trainer.category);
          const isSelected = selectedIds.includes(trainer.id);
          const isDisabled = !isSelected && selectedIds.length >= 3;
          
          return (
            <button 
              key={trainer.id}
              onClick={() => toggleTrainer(trainer)}
              disabled={!allowed}
              className={`bg-white rounded-[2.5rem] border-2 text-left transition-all p-6 relative overflow-hidden ${
                isSelected ? 'border-orange-500 shadow-xl' : 'border-slate-50'
              } ${(!allowed || isDisabled) && 'opacity-60 grayscale'}`}
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-md border-4 border-white shrink-0">
                  <img src={trainer.photoUrl} className="w-full h-full object-cover" alt={trainer.name} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-black text-slate-800 uppercase tracking-tight text-sm">{trainer.name}</h4>
                      <span className={`text-[7px] font-black uppercase px-2 py-0.5 rounded-full ${categoryLabels[trainer.category].color}`}>
                        {categoryLabels[trainer.category].name}
                      </span>
                    </div>
                    {isSelected && <CheckCircle2 className="text-orange-500" size={24} />}
                    {!allowed && <Lock size={18} className="text-slate-300" />}
                  </div>
                  <p className="text-[10px] text-slate-400 font-medium mt-1 leading-snug line-clamp-2">{trainer.bio}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="fixed bottom-24 left-6 right-6 z-50">
        <button 
          onClick={() => onSave(selectedIds)}
          className="w-full bg-slate-900 text-white font-black py-6 rounded-[2.5rem] shadow-2xl flex items-center justify-center gap-3 uppercase tracking-widest text-xs border-t-2 border-white/10 active:scale-95 transition-all"
        >
          <Save size={20} /> Salvar Configuração do Squad
        </button>
      </div>
    </div>
  );
};
