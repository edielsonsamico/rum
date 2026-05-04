
import React, { useState } from 'react';
import { Student, Workout, PlanConfig, PlanTier, PersonalTrainer, Schedule, Badge } from '../types';
import { 
  ChevronLeft, User, ShieldCheck, 
  ArrowUpCircle, Edit3, Sparkles,
  Mail, ShieldAlert, CheckCircle2,
  Users, UserPlus, MessageCircle, Instagram, Send, Shield, Save,
  Calendar, Clock, X, Check, Trash2, RotateCcw, MessageSquarePlus, Trophy, Zap, Star, MessageSquare, Flame, TrendingUp, LogOut, PlayCircle, Lock, RefreshCw
} from 'lucide-react';

interface StudentProfileProps {
  student: Student;
  allStudents: Student[];
  planConfig: PlanConfig;
  plans: PlanConfig[];
  workouts: Workout[];
  currentPersonals: PersonalTrainer[];
  onBack: () => void;
  onStartWorkout: () => void;
  onViewWorkout: (workout: Workout) => void;
  onUpdateStudent: (student: Student) => void;
  onUpdateWorkout: (workout: Workout) => void;
  onOpenChat: () => void;
  onUpgradePlan: (tier: PlanTier) => void;
  onOpenTrainerSelection: () => void;
  onDeleteStudent?: (id: string) => void;
  isStudentView?: boolean;
  onLogout?: () => void;
}

export const StudentProfile: React.FC<StudentProfileProps> = ({ 
  student, allStudents, planConfig, plans, workouts, currentPersonals, onBack, onStartWorkout, onViewWorkout, onUpdateStudent, onUpdateWorkout, onOpenChat, onUpgradePlan, onOpenTrainerSelection, onDeleteStudent, isStudentView, onLogout
}) => {
  const [showPlanPicker, setShowPlanPicker] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editedData, setEditedData] = useState({
    name: student.name,
    goal: student.goal,
    level: student.level,
    injuries: student.injuries || ''
  });

  const handleSaveProfile = () => {
    onUpdateStudent({
      ...student,
      ...editedData
    });
    setIsEditingProfile(false);
  };
  
  // Pegamos o último treino ATIVO (Em andamento) ou o mais recente finalizado
  const activeWorkout = workouts.find(w => w.status === 'EM_ANDAMENTO');
  const lastFinishedWorkout = workouts.find(w => w.status === 'FINALIZADO');
  
  const displayWorkout = activeWorkout || lastFinishedWorkout;
  
  const workoutProgress = displayWorkout 
    ? Math.round((displayWorkout.exercises.filter(ex => ex.completed).length / displayWorkout.exercises.length) * 100)
    : 0;

  const isApto = student.healthStatus !== 'INAPTO';
  const hasActiveWorkout = !!activeWorkout;

  const getLevelInfo = (xp: number) => {
    if (xp < 500) return { title: 'Calouro do Cais', next: 500, color: 'text-orange-500' };
    if (xp < 1500) return { title: 'Vigia de Olinda', next: 1500, color: 'text-cyan-500' };
    if (xp < 5000) return { title: 'Rei do Arrecife', next: 5000, color: 'text-emerald-500' };
    return { title: 'Lenda do Mangue', next: 1000000, color: 'text-slate-900' };
  };

  const levelInfo = getLevelInfo(student.xp || 0);
  const progress = Math.min(((student.xp || 0) / levelInfo.next) * 100, 100);

  const openWhatsApp = (number?: string) => {
    if (!number) return alert("Número de WhatsApp não cadastrado!");
    const cleanNumber = number.replace(/\D/g, '');
    window.open(`https://wa.me/${cleanNumber.startsWith('55') ? cleanNumber : '55' + cleanNumber}`, '_blank');
  };

  return (
    <div className="space-y-6 pb-60 animate-in fade-in duration-500">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 bg-slate-950 rounded-2xl flex items-center justify-center text-orange-500 shadow-lg border border-white/10">
              <Zap size={20} fill="currentColor" />
           </div>
           <div>
              <h2 className="text-sm font-black text-slate-800 uppercase tracking-tighter leading-none">{isStudentView ? 'Minha Arena' : 'Perfil do Aluno'}</h2>
              <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase">Atleta Recife Pro</span>
           </div>
        </div>
        
        <div className="flex gap-2">
           {isEditingProfile ? (
             <button onClick={handleSaveProfile} className="bg-emerald-500 text-white p-2.5 rounded-xl shadow-lg active:scale-90 transition-all"><Save size={18} /></button>
           ) : (
             <button 
               onClick={() => {
                 setEditedData({
                   name: student.name,
                   goal: student.goal,
                   level: student.level,
                   injuries: student.injuries || ""
                 });
                 setIsEditingProfile(true);
               }} 
               className="bg-white border text-slate-500 p-2.5 rounded-xl shadow-sm active:scale-90 transition-all"
             >
               <Edit3 size={18} />
             </button>
           )}
           <button onClick={() => setShowPlanPicker(true)} className="text-[9px] font-black px-4 py-2 rounded-2xl border flex items-center gap-2 bg-slate-100 uppercase tracking-widest">
              {student.plan} <ArrowUpCircle size={10} />
           </button>
           {onDeleteStudent && !isStudentView && (
             <button 
               onClick={() => {
                 if (window.confirm(`Deseja realmente remover o aluno ${student.name}?`)) {
                   onDeleteStudent(student.id);
                   onBack();
                 }
               }}
               className="bg-rose-50 text-rose-500 p-2.5 rounded-xl border border-rose-100"
               title="Remover Aluno"
             >
               <Trash2 size={18} />
             </button>
           )}
           {!isStudentView && <button onClick={onBack} className="p-2 text-slate-600 bg-white rounded-xl border"><ChevronLeft size={20} /></button>}
        </div>
      </div>

      {/* BANNER DE TREINO DISPONÍVEL */}
      {isStudentView && hasActiveWorkout && (
        <div className="bg-orange-500 p-6 rounded-[2.5rem] text-white shadow-[0_20px_40px_rgba(249,115,22,0.3)] animate-bounce-slow">
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                    <PlayCircle size={32} />
                 </div>
                 <div>
                    <h3 className="text-lg font-black uppercase tracking-tighter leading-none">Massa! Treino liberado</h3>
                    <p className="text-[9px] font-bold uppercase tracking-widest opacity-80 mt-1">Foco de hoje: {activeWorkout.muscleGroup}</p>
                 </div>
              </div>
              <button onClick={onStartWorkout} className="bg-white text-orange-600 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all">Começar Visse?</button>
           </div>
        </div>
      )}

      {/* Header Perfil */}
      <div className="bg-white p-8 rounded-[3rem] border shadow-xl flex flex-col items-center text-center gap-6 relative overflow-hidden">
        <div className="absolute top-4 right-4">
           {isStudentView && <button onClick={() => window.location.reload()} className="p-3 bg-slate-50 text-slate-400 rounded-2xl border border-slate-100 hover:text-orange-500 transition-all"><RefreshCw size={18} /></button>}
        </div>
        
        <div className="relative">
          <div className="w-28 h-28 bg-slate-100 rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl relative">
            {student.photoUrl ? <img src={student.photoUrl} className="w-full h-full object-cover" /> : <User size={40} className="mx-auto mt-8 text-slate-300" />}
          </div>
          <div className="absolute -bottom-2 -right-2 bg-slate-950 text-white w-10 h-10 rounded-2xl flex items-center justify-center border-4 border-white shadow-lg">
             <Star size={18} fill="currentColor" className="text-orange-500" />
          </div>
        </div>

        <div className="w-full space-y-4">
          {isEditingProfile ? (
            <div className="space-y-3">
              <div>
                <label className="text-[8px] font-black uppercase text-slate-400 block mb-1">Nome Completo</label>
                <input 
                  type="text" 
                  value={editedData.name} 
                  onChange={e => setEditedData({...editedData, name: e.target.value})}
                  className="w-full bg-slate-50 border rounded-xl p-3 text-center font-black text-slate-800 uppercase tracking-tight focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-left">
                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Objetivo</span>
                  <input 
                    type="text" 
                    value={editedData.goal} 
                    onChange={e => setEditedData({...editedData, goal: e.target.value})}
                    className="w-full bg-white border rounded-lg p-1.5 text-[10px] font-black uppercase"
                  />
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-left">
                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Nível</span>
                  <select 
                    value={editedData.level} 
                    onChange={e => setEditedData({...editedData, level: e.target.value as any})}
                    className="w-full bg-white border rounded-lg p-1.5 text-[10px] font-black uppercase"
                  >
                    <option value="MARCO_ZERO">Marco Zero</option>
                    <option value="BRISA">Brisa</option>
                    <option value="ARRECIFE">Arrecife</option>
                    <option value="MARE_ALTA">Maré Alta</option>
                    <option value="TUBARAO_PRO">Tubarão Pro</option>
                    <option value="IMORTAL">Imortal</option>
                  </select>
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-left">
                <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Restrições (Lesões)</span>
                <textarea 
                  value={editedData.injuries} 
                  onChange={e => setEditedData({...editedData, injuries: e.target.value})}
                  className="w-full bg-white border rounded-lg p-1.5 text-[10px] font-black uppercase min-h-[60px]"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-1">
              <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">{student.name}</h3>
              <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${levelInfo.color}`}>{levelInfo.title}</p>
              
              <div className="grid grid-cols-2 gap-2 mt-4">
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-left">
                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Objetivo</span>
                  <span className="text-[10px] font-black text-slate-800 uppercase leading-none">{student.goal}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-left">
                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Nível</span>
                  <span className="text-[10px] font-black text-slate-800 uppercase leading-none">{student.level}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="w-full space-y-2 mt-2">
           <div className="flex justify-between items-center px-1">
              <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Progressão</span>
              <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{student.xp || 0} / {levelInfo.next} XP</span>
           </div>
           <div className="h-2.5 bg-slate-50 rounded-full overflow-hidden border border-slate-100">
              <div className="h-full bg-gradient-to-r from-orange-500 to-rose-500 rounded-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
           </div>
        </div>
      </div>

      {/* MONITORAMENTO / PROGRESSO ATUAL */}
      <div className="bg-slate-950 p-8 rounded-[3rem] shadow-2xl space-y-6 relative overflow-hidden border border-white/5">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl"></div>
        <div className="flex justify-between items-center relative z-10">
           <h4 className="text-[10px] font-black text-white/40 uppercase tracking-widest flex items-center gap-2">
             <TrendingUp size={14} className="text-orange-500" /> {isStudentView ? 'Sua Ficha Atual' : 'Prescrição Ativa'}
           </h4>
           {hasActiveWorkout && (
             <span className="flex items-center gap-1.5 bg-emerald-500 text-white text-[8px] font-black px-3 py-1 rounded-full animate-pulse uppercase">
                Em Andamento
             </span>
           )}
        </div>

        {displayWorkout ? (
          <div className="space-y-6 relative z-10">
            <div className="flex justify-between items-end">
               <div>
                  <h5 className="text-2xl font-black text-white uppercase tracking-tighter italic leading-none">{displayWorkout.muscleGroup}</h5>
                  <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-2">{displayWorkout.location} • {displayWorkout.duration} min</p>
               </div>
               <div className="text-right">
                  <span className="text-3xl font-black text-orange-500 leading-none">{workoutProgress}%</span>
                  <p className="text-[8px] font-black text-white/40 uppercase tracking-widest">Concluído</p>
               </div>
            </div>

            <div className="h-4 bg-white/5 rounded-full overflow-hidden p-1 border border-white/10">
               <div className="h-full bg-gradient-to-r from-orange-500 to-rose-500 rounded-full transition-all duration-700" style={{ width: `${workoutProgress}%` }}></div>
            </div>

            {isStudentView && displayWorkout.status === 'EM_ANDAMENTO' && (
              <button onClick={onStartWorkout} className="w-full bg-white text-slate-950 font-black py-4 rounded-2xl text-[10px] uppercase tracking-widest shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-all">Retomar Treino <PlayCircle size={14} /></button>
            )}
          </div>
        ) : (
          <div className="py-10 text-center border-2 border-dashed border-white/5 rounded-[2.5rem] flex flex-col items-center gap-3">
             <Clock className="text-white/10" size={32} />
             <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">Aguardando seu mestre prescrever o próximo treino...</p>
          </div>
        )}
      </div>

      {/* Squad de Supervisão */}
      <div className="bg-white p-6 rounded-[2.5rem] border shadow-md space-y-4">
        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 px-1">
          <Shield size={14} className="text-orange-500" /> Meu Squad de Apoio
        </h4>
        <div className="grid grid-cols-1 gap-3">
          {currentPersonals.length > 0 ? currentPersonals.map(t => (
            <div key={t.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3">
                <img src={t.photoUrl} className="w-10 h-10 rounded-xl object-cover" />
                <div>
                   <h5 className="text-[10px] font-black text-slate-800 uppercase leading-none">{t.name}</h5>
                   <p className="text-[7px] font-bold text-slate-400 uppercase tracking-widest mt-1">Mentor Responsável</p>
                </div>
              </div>
              <button onClick={() => openWhatsApp(t.whatsapp)} className="bg-emerald-500 text-white p-2.5 rounded-xl shadow-lg active:scale-90 transition-all"><MessageCircle size={18} /></button>
            </div>
          )) : (
            <div className="py-4 text-center border-2 border-dashed border-slate-50 rounded-2xl">
               <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest">Nenhum mentor vinculado.</p>
            </div>
          )}
        </div>
      </div>

      {/* Ações Inferiores */}
      <div className="fixed bottom-24 left-6 right-6 flex gap-4 max-w-4xl mx-auto z-40 drop-shadow-2xl">
        {isStudentView && onLogout && (
          <button onClick={onLogout} className="bg-white border border-slate-100 text-rose-500 p-6 rounded-[2rem] shadow-lg active:scale-90"><LogOut size={20} /></button>
        )}
        <button onClick={onOpenChat} className="flex-1 bg-white border border-slate-100 text-slate-900 font-black py-6 rounded-[2.5rem] text-[10px] uppercase shadow-lg tracking-widest active:scale-95 transition-all">Chat Prof</button>
        <button 
          onClick={onStartWorkout}
          disabled={!isApto}
          className={`flex-[2] font-black py-6 rounded-[2.5rem] text-[10px] uppercase shadow-2xl transition-all flex items-center justify-center gap-2 tracking-widest ${isApto ? 'bg-orange-500 text-white active:scale-95' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
        >
          {!isApto ? 'Acesso Bloqueado' : (hasActiveWorkout ? <><Flame size={16} /> Retomar Treino</> : <><PlayCircle size={16} /> Começar Novo Treino</>)}
        </button>
      </div>
    </div>
  );
};
