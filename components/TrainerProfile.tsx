
import React, { useState, useEffect, useRef } from 'react';
import { PlanConfig, Student } from '../types';
import { 
  ChevronLeft, User, TrendingUp, Users, 
  DollarSign, Settings, LogOut, Award, 
  Sparkles, MapPin, Edit3, Save, Check, Key, ShieldCheck,
  Download, Upload, FileJson, AlertTriangle, RefreshCw, ShieldAlert,
  Coffee, HeartHandshake, QrCode, Lock
} from 'lucide-react';

interface TrainerProfileProps {
  name: string;
  onNameChange: (name: string) => void;
  studentsCount: number;
  activeSquads: number;
  plans: PlanConfig[];
  students: Student[];
  onBack: () => void;
  onLogout: () => void;
  onResetAllData: () => void;
}

export const TrainerProfile: React.FC<TrainerProfileProps> = ({ 
  name, onNameChange, studentsCount, activeSquads, plans, students, onBack, onLogout, onResetAllData 
}) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(name);
  const [hasKey, setHasKey] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [showDonation, setShowDonation] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Estado do Personal (Ilimitado)
  const bonusTokens = 99; 
  const maxStudents = 50;
  const maxSquads = 10;

  useEffect(() => {
    if (window.aistudio?.hasSelectedApiKey) {
      window.aistudio.hasSelectedApiKey().then(setHasKey);
    }
  }, []);

  const handleSaveName = () => { onNameChange(tempName); setIsEditingName(false); };

  return (
    <div className="space-y-6 pb-40 animate-in fade-in duration-500">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 -ml-2 text-slate-600"><ChevronLeft size={24} /></button>
          <h2 className="text-xl font-bold text-slate-800 tracking-tight">Admin do Mestre</h2>
        </div>
        <button onClick={onLogout} className="p-2 text-rose-500 hover:bg-rose-50 rounded-full transition-colors"><LogOut size={20} /></button>
      </div>

      {/* Status da Conta */}
      <div className="bg-slate-950 p-6 rounded-[2.5rem] text-white flex items-center justify-between border border-white/5">
         <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
               <ShieldCheck size={24} />
            </div>
            <div>
               <p className="text-[10px] font-black uppercase text-cyan-400">Status da Conta</p>
               <h4 className="text-sm font-black uppercase">Plano Mestre (Ilimitado)</h4>
            </div>
         </div>
         <div className="bg-white/10 px-4 py-2 rounded-xl text-[9px] font-black uppercase text-white/50">Ativo</div>
      </div>

      {/* Hero Trainer */}
      <div className="bg-white p-8 rounded-[3rem] border shadow-xl flex flex-col items-center text-center gap-4 relative overflow-hidden">
        <div className="w-28 h-28 bg-gradient-to-br from-orange-500 to-rose-600 rounded-[2.5rem] p-1 shadow-2xl">
          <div className="w-full h-full bg-white rounded-[2.2rem] overflow-hidden flex items-center justify-center text-slate-300">
             <User size={60} />
          </div>
        </div>
        <div className="space-y-2 w-full max-w-xs">
          {isEditingName ? (
            <div className="flex gap-2"><input autoFocus type="text" value={tempName} onChange={e => setTempName(e.target.value)} className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-center"/><button onClick={handleSaveName} className="bg-slate-900 text-white p-2 rounded-xl"><Check size={20} /></button></div>
          ) : (
            <div className="flex items-center justify-center gap-2 group"><h3 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">{name}</h3><button onClick={() => setIsEditingName(true)} className="p-1 text-slate-300 opacity-0 group-hover:opacity-100"><Edit3 size={16} /></button></div>
          )}
        </div>
      </div>

      {/* Capacidade do Mestre */}
      <div className="bg-white p-6 rounded-[3rem] border shadow-sm space-y-6">
         <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 ml-2">
           <TrendingUp size={14} className="text-cyan-500" /> Capacidade do Mestre
         </h4>
         <div className="space-y-4">
            <div className="space-y-2">
               <div className="flex justify-between text-[10px] font-black uppercase"><span>Alunos ({studentsCount})</span><span className="text-cyan-500">Ilimitado</span></div>
               <div className="h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-cyan-500 transition-all w-full"></div></div>
            </div>
            <div className="space-y-2">
               <div className="flex justify-between text-[10px] font-black uppercase"><span>Squads ({activeSquads})</span><span className="text-orange-500">Ilimitado</span></div>
               <div className="h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-orange-500 transition-all w-full"></div></div>
            </div>
         </div>
      </div>

      {/* Seção de Doação / Fortalecer a Orla */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-800 p-8 rounded-[3rem] text-white shadow-2xl space-y-6 relative overflow-hidden">
         <div className="absolute top-0 right-0 p-8 opacity-10"><HeartHandshake size={100} /></div>
         <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-3">
               <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center"><Coffee size={24} /></div>
               <div>
                  <h4 className="text-lg font-black uppercase leading-tight italic">Fortalecer a Orla</h4>
                  <p className="text-[9px] font-bold text-white/60 uppercase tracking-widest">Apoie o desenvolvimento do Recife Pro</p>
               </div>
            </div>
            <p className="text-xs font-medium leading-relaxed">Doe qualquer valor para ajudar o app a crescer e ganhe <strong>3 Bônus Pro</strong> (limite de 3x/mês) para testar funções exclusivas.</p>
            
            <button 
              onClick={() => setShowDonation(!showDonation)}
              className="w-full bg-white text-indigo-700 font-black py-4 rounded-2xl uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-all"
            >
              <QrCode size={16} /> {showDonation ? 'Fechar QR Code' : 'Pagar um Café (PIX)'}
            </button>

            {showDonation && (
              <div className="bg-white p-6 rounded-3xl flex flex-col items-center gap-4 animate-in slide-in-from-top-4">
                 <div className="w-32 h-32 bg-slate-100 rounded-2xl p-2 border-2 border-indigo-100 flex items-center justify-center"><QrCode size={80} className="text-slate-900" /></div>
                 <p className="text-slate-900 text-[9px] font-black uppercase">Chave PIX: apoie@recifepro.fit</p>
                 <div className="bg-indigo-50 px-4 py-2 rounded-xl border border-indigo-100 flex items-center gap-2">
                    <Sparkles size={12} className="text-indigo-600" />
                    <span className="text-indigo-900 text-[8px] font-black uppercase">Bônus Atual: {bonusTokens} créditos</span>
                 </div>
              </div>
            )}
         </div>
      </div>
      
      {/* Zona de Perigo / Developer Settings */}
      <div className="bg-rose-50 p-6 rounded-[3rem] border border-rose-100 space-y-4 mx-2">
         <h4 className="text-[10px] font-black text-rose-400 uppercase tracking-widest flex items-center gap-2 ml-2">
           <AlertTriangle size={14} /> Zona de Perigo (Modo Debug)
         </h4>
         <button 
           onClick={onResetAllData}
           className="w-full bg-white text-rose-500 border border-rose-200 font-black py-4 rounded-2xl uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-all"
         >
           <RefreshCw size={14} /> Reiniciar Todos os Dados
         </button>
      </div>

      <div className="p-6 text-center">
        <p className="text-[8px] font-black text-slate-300 uppercase tracking-[0.2em]">Recife Trainer Pro © 2025</p>
        <p className="text-[7px] text-slate-200 font-bold mt-1 uppercase">Versão 3.6.0 • Trial Management Active</p>
      </div>
    </div>
  );
};
