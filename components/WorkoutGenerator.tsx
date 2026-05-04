
import React, { useState } from 'react';
import { Student, TrainingLocation, Workout } from '../types';
import { generateWorkout } from '../geminiService';
import { ChevronLeft, Zap, MapPin, Clock, LayoutGrid, Loader2, Thermometer, BatteryLow, BatteryMedium, BatteryFull, AlertCircle, RefreshCw, Key, ShieldAlert, ShieldCheck, Send, CheckCircle2 } from 'lucide-react';
import { WorkoutDisplay } from './WorkoutDisplay';

interface WorkoutGeneratorProps {
  student: Student;
  onComplete: (workout: Workout) => void;
  onCancel: () => void;
}

export const WorkoutGenerator: React.FC<WorkoutGeneratorProps> = ({ student, onComplete, onCancel }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(false);
  const [errorType, setErrorType] = useState<'QUOTA' | 'MODEL' | 'GENERIC' | null>(null);
  const [energyLevel, setEnergyLevel] = useState<number>(3);
  const [location, setLocation] = useState<TrainingLocation>('ACADEMIA');
  const [muscleGroup, setMuscleGroup] = useState('Full Body');
  const [duration, setDuration] = useState(45);
  const [generatedWorkout, setGeneratedWorkout] = useState<Workout | null>(null);

  const isApto = student.healthStatus !== 'INAPTO';

  const handleRecalibrate = () => {
    setMuscleGroup('Mobilidade e Recuperação');
    setDuration(30);
  };

  const handleGenerate = async () => {
    if (!isApto) return;
    setLoading(true);
    setErrorType(null);
    try {
      const workoutData = await generateWorkout(student, location, muscleGroup, duration, energyLevel);
      const fullWorkout: Workout = {
        ...workoutData,
        id: crypto.randomUUID(),
        studentId: student.id,
        status: 'EM_ANDAMENTO',
        exercises: workoutData.exercises || []
      } as Workout;
      
      setGeneratedWorkout(fullWorkout);
      setStep(2);
    } catch (error: any) {
      console.error("Erro na geração:", error);
      setErrorType('GENERIC');
    } finally {
      setLoading(false);
    }
  };

  const handlePrescribe = () => {
    if (generatedWorkout) {
      setStep(3); // Mostra confirmação de envio
      setTimeout(() => {
        onComplete(generatedWorkout);
      }, 1500);
    }
  };

  if (step === 3) {
    return (
      <div className="fixed inset-0 bg-white z-[100] flex flex-col items-center justify-center p-8 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-32 h-32 bg-emerald-500 text-white rounded-[3rem] flex items-center justify-center shadow-[0_20px_50px_rgba(16,185,129,0.3)] mb-8 animate-bounce">
           <Send size={48} />
        </div>
        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter italic italic">Treino Enviado!</h2>
        <p className="text-sm font-medium text-slate-500 mt-2">
          Oxe, ficou massa! <strong>{student.name}</strong> já pode acessar a ficha nova no app.
        </p>
        <div className="mt-8 flex items-center gap-2 text-emerald-600 font-black text-[10px] uppercase tracking-widest">
           <CheckCircle2 size={16} /> Sincronizado com a Nuvem
        </div>
      </div>
    );
  }

  if (step === 2 && generatedWorkout) {
    return (
      <div className="space-y-6 pb-20 animate-in slide-in-from-right-4 duration-500">
        <div className="flex items-center justify-between">
           <button onClick={() => setStep(1)} className="flex items-center gap-2 text-slate-500 font-bold text-xs">
              <ChevronLeft size={20} /> Ajustar Configuração
           </button>
           <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest">Prévia do Mestre</span>
        </div>

        <div className="bg-slate-900 p-6 rounded-[2.5rem] text-white space-y-2">
           <h3 className="text-2xl font-black uppercase tracking-tighter italic">{generatedWorkout.muscleGroup}</h3>
           <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{generatedWorkout.location} • {generatedWorkout.duration} min</p>
        </div>

        <div className="space-y-4">
          {generatedWorkout.exercises.map((ex, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between">
               <div>
                  <h4 className="font-black text-slate-800 text-sm uppercase">{ex.name}</h4>
                  <p className="text-[9px] font-bold text-slate-400 uppercase">{ex.sets}x {ex.reps} • {ex.load}</p>
               </div>
               <Zap size={16} className="text-orange-500" />
            </div>
          ))}
        </div>

        <div className="fixed bottom-24 left-6 right-6 z-50 flex flex-col gap-3">
          <button 
            onClick={handlePrescribe}
            className="w-full bg-slate-900 text-white font-black py-6 rounded-[2.5rem] shadow-2xl flex items-center justify-center gap-3 uppercase tracking-widest text-xs border-t-2 border-white/10 active:scale-95 transition-all"
          >
            <Send size={18} className="text-cyan-400" /> Confirmar e Enviar para Aluno
          </button>
          <button onClick={() => setStep(1)} className="text-[9px] font-black text-slate-400 uppercase tracking-widest text-center py-2">Descartar e Refazer</button>
        </div>
      </div>
    );
  }

  // ... (Mantenha o Step 1 do WorkoutGenerator original)
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-3">
        <button onClick={onCancel} className="p-2 -ml-2 text-slate-600">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-xl font-bold">Novo Treino: {student.name}</h2>
      </div>

      {energyLevel <= 2 && (
        <div className="bg-orange-500 rounded-[2rem] p-6 text-white shadow-xl shadow-orange-100 flex flex-col gap-4 animate-in slide-in-from-top-4">
           <div className="flex items-start gap-4">
              <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md border border-white/10 shrink-0">
                <AlertCircle size={28} className="text-white animate-pulse" />
              </div>
              <div>
                <h4 className="text-sm font-black uppercase tracking-widest mb-1">PROTOCOLO DE RECALIBRAGEM</h4>
                <p className="text-xs font-medium leading-relaxed opacity-90">
                  Energia crítica ({energyLevel}/5). Recomendamos foco em Mobilidade e Recuperação.
                </p>
              </div>
           </div>
           <button 
            onClick={handleRecalibrate}
            className="w-full bg-white text-orange-600 font-black py-4 rounded-2xl shadow-lg flex items-center justify-center gap-3 active:scale-95 transition-all text-xs tracking-widest uppercase"
           >
             <RefreshCw size={18} /> Ativar Recuperação (30 min)
           </button>
        </div>
      )}

      {/* Energy Check-in */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Thermometer size={14} className="text-orange-500" /> Check-in de Energia
          </h3>
          <span className={`px-3 py-1 rounded-full text-[9px] font-black tracking-widest uppercase ${energyLevel <= 2 ? 'bg-orange-100 text-orange-600' : 'bg-emerald-100 text-emerald-600'}`}>
            {energyLevel <= 2 ? 'ALERTA TÉRMICO' : 'PRONTO PARA CARGA'}
          </span>
        </div>
        <div className="flex justify-between gap-2">
          {[1, 2, 3, 4, 5].map(level => (
            <button
              key={level}
              onClick={() => setEnergyLevel(level)}
              className={`flex-1 py-5 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                energyLevel === level 
                  ? 'border-orange-500 bg-orange-50 text-orange-600 shadow-lg shadow-orange-100' 
                  : 'border-slate-50 bg-slate-50 text-slate-300'
              }`}
            >
              {level <= 2 ? <BatteryLow size={20} /> : level <= 4 ? <BatteryMedium size={20} /> : <BatteryFull size={20} />}
              <span className="text-lg font-black leading-none">{level}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Configuration Form */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-xl space-y-8">
        <div className="space-y-4">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <MapPin size={14} className="text-cyan-500" /> Local Contextual
          </label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'ACADEMIA', label: 'Academia', sub: 'Climatizado' },
              { id: 'BOA_VIAGEM', label: 'Boa Viagem', sub: 'Areia/Sol' },
              { id: 'JAQUEIRA', label: 'Jaqueira', sub: 'Parque' },
              { id: 'CASA', label: 'Em Casa', sub: 'Sem Equip.' }
            ].map(loc => (
              <button
                key={loc.id}
                onClick={() => setLocation(loc.id as TrainingLocation)}
                className={`p-4 rounded-2xl border-2 text-left transition-all ${
                  location === loc.id 
                    ? 'border-cyan-500 bg-cyan-50 text-cyan-700 shadow-md' 
                    : 'border-slate-50 bg-slate-50 text-slate-400 opacity-60'
                }`}
              >
                <div className="text-sm font-black uppercase tracking-tight leading-none mb-1">{loc.label}</div>
                <div className="text-[9px] font-bold opacity-70 uppercase tracking-widest">{loc.sub}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <LayoutGrid size={14} className="text-orange-500" /> Foco do Treino
          </label>
          <select 
            value={muscleGroup}
            onChange={(e) => setMuscleGroup(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-[1.5rem] p-4 text-xs font-black uppercase tracking-widest focus:ring-4 focus:ring-orange-500/5 focus:outline-none"
          >
            <option>Full Body</option>
            <option>Membros Superiores</option>
            <option>Membros Inferiores</option>
            <option>Core / Abdômen</option>
            <option>Mobilidade e Recuperação</option>
          </select>
        </div>

        <div className="space-y-4">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Clock size={14} className="text-purple-500" /> Duração Pro
          </label>
          <div className="flex gap-3">
            {[30, 45, 60].map(d => (
              <button
                key={d}
                onClick={() => setDuration(d)}
                className={`flex-1 py-4 rounded-2xl border-2 font-black text-xs transition-all tracking-widest ${
                  duration === d 
                    ? 'border-purple-500 bg-purple-50 text-purple-700 shadow-md' 
                    : 'border-slate-50 bg-slate-50 text-slate-300 opacity-60'
                }`}
              >
                {d} MIN
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        disabled={loading}
        onClick={handleGenerate}
        className="w-full bg-slate-900 text-white font-black py-5 rounded-[2rem] shadow-2xl flex items-center justify-center gap-3 disabled:opacity-70 active:scale-95 transition-all border-t-4 border-slate-800 text-sm tracking-widest uppercase"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" size={24} />
            Coach AI Recife Criando...
          </>
        ) : (
          <>
            <Zap size={24} className="text-orange-400" />
            Gerar Treino Contextual
          </>
        )}
      </button>
    </div>
  );
};
