
import React, { useState, useEffect } from 'react';
import { Schedule } from '../types';
import { 
  ChevronLeft, Calendar as CalendarIcon, MapPin, 
  Clock, User, ArrowRight, Bell, Sparkles, 
  AlertCircle, CheckCircle2, History, Info
} from 'lucide-react';

interface MasterScheduleProps {
  trainerName: string;
  schedules: (Schedule & { studentName: string, studentStatus: string })[];
  onBack: () => void;
  onSelectStudent: (name: string) => void;
}

export const MasterSchedule: React.FC<MasterScheduleProps> = ({ trainerName, schedules, onBack, onSelectStudent }) => {
  const [showToast, setShowToast] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Novo agendamento: Maria Oliveira para amanhã.", type: 'success', time: 'Há 5min' },
    { id: 2, text: "João Silva está há 4 dias sem registrar treino.", type: 'warning', time: 'Há 1h' },
    { id: 3, text: "Dica do Coach: Calor de 34°C amanhã. Reforce hidratação.", type: 'ai', time: 'Agora' }
  ]);

  useEffect(() => {
    // Simular notificação ao carregar
    const timer = setTimeout(() => setShowToast(true), 1000);
    const hideTimer = setTimeout(() => setShowToast(false), 5000);
    return () => { clearTimeout(timer); clearTimeout(hideTimer); };
  }, []);

  // Ordenar agendamentos por data e hora
  const sortedSchedules = [...schedules].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}`);
    const dateB = new Date(`${b.date}T${b.time}`);
    return dateA.getTime() - dateB.getTime();
  });

  // Agrupar por data
  const grouped = sortedSchedules.reduce((acc, s) => {
    if (!acc[s.date]) acc[s.date] = [];
    acc[s.date].push(s);
    return acc;
  }, {} as Record<string, typeof sortedSchedules>);

  return (
    <div className="space-y-6 pb-40 animate-in fade-in duration-500 relative">
      {/* Toast de Notificação */}
      <div className={`fixed top-20 left-4 right-4 z-[60] transition-all duration-500 transform ${showToast ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0 pointer-events-none'}`}>
         <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/10">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shrink-0">
               <Bell size={20} className="animate-bounce" />
            </div>
            <div className="flex-1">
               <p className="text-[10px] font-black uppercase tracking-widest text-orange-400">Notificação Pro</p>
               <p className="text-xs font-bold">Você tem {notifications.length} novas atualizações na sua agenda.</p>
            </div>
            <button onClick={() => setShowToast(false)} className="text-white/40"><History size={16} /></button>
         </div>
      </div>

      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 -ml-2 text-slate-600"><ChevronLeft size={24} /></button>
          <div className="flex flex-col">
            <h2 className="text-xl font-bold text-slate-800 tracking-tight">Agenda Profissional</h2>
            <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest">{trainerName}</span>
          </div>
        </div>
        <div className="relative">
          <button className="p-3 bg-white rounded-2xl border border-slate-100 shadow-sm text-slate-400">
            <Bell size={20} />
          </button>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[8px] font-black rounded-full flex items-center justify-center border-2 border-white">{notifications.length}</div>
        </div>
      </div>

      {/* Hero Schedule */}
      <div className="bg-slate-900 p-8 rounded-[3.5rem] text-white shadow-xl flex flex-col gap-4 overflow-hidden relative">
         <div className="absolute right-[-10%] opacity-10"><Sparkles size={120} /></div>
         <div className="relative z-10">
            <h4 className="text-2xl font-black italic uppercase leading-none">Command Center</h4>
            <div className="flex gap-4 mt-4">
               <div>
                  <p className="text-[9px] font-black text-white/40 uppercase tracking-widest">Treinos do Mês</p>
                  <p className="text-xl font-black">{schedules.length}</p>
               </div>
               <div className="w-px h-8 bg-white/10 mt-1"></div>
               <div>
                  <p className="text-[9px] font-black text-white/40 uppercase tracking-widest">Alunos Pendentes</p>
                  <p className="text-xl font-black text-orange-400">{schedules.filter(s => s.studentStatus === 'INAPTO').length}</p>
               </div>
            </div>
         </div>
      </div>

      {/* Central de Alertas */}
      <div className="space-y-3">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 flex items-center gap-2">
          <Info size={14} className="text-cyan-500" /> Central de Alertas
        </h3>
        <div className="bg-white p-2 rounded-[2.5rem] border shadow-sm divide-y divide-slate-50">
          {notifications.map(n => (
            <div key={n.id} className="p-4 flex items-center gap-4">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                n.type === 'warning' ? 'bg-rose-50 text-rose-500' : n.type === 'ai' ? 'bg-cyan-50 text-cyan-500' : 'bg-emerald-50 text-emerald-500'
              }`}>
                {n.type === 'warning' ? <AlertCircle size={16} /> : n.type === 'ai' ? <Sparkles size={16} /> : <CheckCircle2 size={16} />}
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-bold text-slate-700 leading-tight">{n.text}</p>
                <span className="text-[8px] font-black uppercase text-slate-300 tracking-tighter">{n.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 flex items-center gap-2">
          <CalendarIcon size={14} className="text-orange-500" /> Cronograma Detalhado
        </h3>

        {Object.keys(grouped).length > 0 ? Object.keys(grouped).map(date => (
          <div key={date} className="space-y-4">
             <div className="flex items-center gap-3 px-2">
                <div className="h-px flex-1 bg-slate-200"></div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{new Date(date).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
                <div className="h-px flex-1 bg-slate-200"></div>
             </div>
             
             <div className="grid grid-cols-1 gap-3 px-2">
                {grouped[date].map(s => (
                  <div key={s.id} className="bg-white p-5 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-slate-50 rounded-2xl flex flex-col items-center justify-center text-slate-800 border border-slate-100 shadow-inner">
                          <span className="text-[10px] font-black leading-none">{s.time}</span>
                       </div>
                       <div>
                          <div className="flex items-center gap-2">
                             <h5 className="text-sm font-black text-slate-800 uppercase tracking-tight">{s.studentName}</h5>
                             {s.studentStatus === 'INAPTO' && <AlertCircle size={12} className="text-rose-500 animate-pulse" />}
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                             <span className="text-[8px] font-black text-cyan-600 uppercase bg-cyan-50 px-2 py-0.5 rounded-full">{s.type}</span>
                             <span className="text-[8px] font-bold text-slate-300">RECIFE PRO</span>
                          </div>
                       </div>
                    </div>
                    <button 
                      onClick={() => onSelectStudent(s.studentName)}
                      className="p-3 bg-slate-50 text-slate-300 rounded-xl group-hover:text-orange-500 group-hover:bg-orange-50 transition-all shadow-sm"
                    >
                      <ArrowRight size={18} />
                    </button>
                  </div>
                ))}
             </div>
          </div>
        )) : (
          <div className="py-20 text-center space-y-4 bg-white rounded-[3rem] border-2 border-dashed border-slate-100 mx-2">
             <div className="w-16 h-16 bg-slate-50 rounded-2xl mx-auto flex items-center justify-center text-slate-200"><CalendarIcon size={32} /></div>
             <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Nenhuma aula agendada no momento</p>
          </div>
        )}
      </div>
    </div>
  );
};
