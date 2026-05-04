
import React, { useState, useEffect } from 'react';
import { Student, WeatherDay, Team } from '../types';
import { getRecifeWeatherForecast } from '../geminiService';
import { 
  Search, Plus, Zap, User, ThermometerSun, AlertTriangle, 
  Clock, ShieldCheck, ShieldAlert, CreditCard, ExternalLink,
  Sun, CloudSun, Droplets, MapPin, Wind, Users, Filter, Lock, Shield, UserCog, Trash2, LayoutGrid, Trophy, Medal, Star
} from 'lucide-react';

interface DashboardProps {
  students: Student[];
  teams: Team[];
  onSelectStudent: (student: Student) => void;
  onStartWorkout: (student: Student) => void;
  onAddStudent: () => void;
  onOpenPlans: () => void;
  onOpenTrainers: () => void;
  onDeleteStudent: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ students, teams, onSelectStudent, onStartWorkout, onAddStudent, onOpenPlans, onOpenTrainers, onDeleteStudent }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTeamId, setSelectedTeamId] = useState<string>('');
  const [weatherData, setWeatherData] = useState<{days: WeatherDay[], sourceUrls: string[]} | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(true);

  // Simulação de limite do Personal Trial
  const MAX_STUDENTS = 50;
  const isOverLimit = students.length >= MAX_STUDENTS;

  useEffect(() => {
    async function loadWeather() {
      const data = await getRecifeWeatherForecast();
      setWeatherData(data);
      setLoadingWeather(false);
    }
    loadWeather();
  }, []);

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTeam = selectedTeamId ? s.teamId === selectedTeamId : true;
    return matchesSearch && matchesTeam;
  });

  const leaderboard = [...students].sort((a, b) => (b.xp || 0) - (a.xp || 0)).slice(0, 3);

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-500">
      {/* Banner Status */}
      <div className="bg-cyan-500 text-white px-6 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-lg mx-2">
         <ShieldCheck size={12} /> Plano Mestre Ativo: Uso Ilimitado
      </div>

      <div className="flex justify-between items-center px-1">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-lg">
             <User size={20} />
           </div>
           <div>
             <h2 className="text-sm font-black text-slate-800 uppercase tracking-tighter leading-none">Minha Arena</h2>
             <span className="text-[9px] font-bold text-cyan-500 tracking-widest uppercase">Status: Premium Ilimitado</span>
           </div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="bg-slate-950 p-6 rounded-[3rem] text-white shadow-2xl relative overflow-hidden border border-white/5">
        <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12"><Trophy size={100} /></div>
        <div className="relative z-10 space-y-4">
           <div className="flex items-center gap-2">
              <Trophy size={18} className="text-orange-500" />
              <h3 className="text-[10px] font-black uppercase tracking-widest text-white/60">Top Squad Mensal</h3>
           </div>
           <div className="grid grid-cols-3 gap-2">
              {leaderboard.map((student, idx) => (
                <div key={student.id} onClick={() => onSelectStudent(student)} className="bg-white/5 p-4 rounded-[2rem] border border-white/5 flex flex-col items-center gap-2 text-center cursor-pointer hover:bg-white/10 transition-all">
                   <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-white/10 shadow-lg bg-slate-800">
                     {student.photoUrl ? <img src={student.photoUrl} className="w-full h-full object-cover" /> : <User size={20} className="mx-auto mt-3 opacity-30" />}
                   </div>
                   <p className="text-[9px] font-black uppercase tracking-tight truncate w-full">{student.name.split(' ')[0]}</p>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Lista de Alunos */}
      <div className="space-y-4">
        <div className="flex justify-between items-center px-2">
           <h3 className="font-black text-slate-800 uppercase tracking-tighter flex items-center gap-2">Meus Alunos <span className="text-[10px] text-slate-300">({students.length})</span></h3>
           <button 
            onClick={onAddStudent} 
            className="p-2.5 rounded-2xl bg-slate-900 text-white shadow-xl active:scale-90 transition-all font-black"
           >
             <Plus size={20} strokeWidth={4} />
           </button>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
          <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Buscar por nome..." className="w-full bg-white border border-slate-100 rounded-[1.5rem] py-4 pl-12 pr-4 text-xs font-medium focus:outline-none shadow-sm"/>
        </div>

        <div className="space-y-3">
          {filteredStudents.length > 0 ? filteredStudents.map(student => (
            <div key={student.id} className="bg-white p-5 rounded-[2.5rem] border border-slate-50 shadow-sm flex items-center justify-between group cursor-pointer" onClick={() => onSelectStudent(student)}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded-xl overflow-hidden relative">
                  {student.photoUrl ? <img src={student.photoUrl} className="w-full h-full object-cover" /> : <User size={20} className="text-slate-300 mx-auto mt-3" />}
                </div>
                <div>
                  <h4 className="font-black text-slate-800 text-sm uppercase tracking-tight">{student.name}</h4>
                  <div className="flex items-center gap-2"><div className="flex items-center gap-1 text-orange-500"><Zap size={10} fill="currentColor" /><span className="text-[10px] font-black">{student.xp || 0} XP</span></div></div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm(`Deseja remover o aluno ${student.name} do sistema?`)) {
                      onDeleteStudent(student.id);
                    }
                  }}
                  className="p-2 text-slate-300 hover:text-rose-500 transition-colors active:scale-75"
                  title="Remover Aluno"
                >
                  <Trash2 size={18} />
                </button>
                <Zap size={20} className="text-slate-200 group-hover:text-orange-500 transition-colors" fill="currentColor" />
              </div>
            </div>
          )) : (
            <div className="py-16 text-center text-slate-300 font-black uppercase text-[10px] tracking-widest flex flex-col items-center gap-2">
              <LayoutGrid size={32} className="opacity-20" /> Ninguém por aqui...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
