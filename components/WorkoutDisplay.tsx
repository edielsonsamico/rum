
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Workout, Student, Exercise } from '../types';
import { 
  Check, Info, Share2, 
  Clock, RefreshCw, X, 
  Play, Edit2, Save, Link, Heart, 
  Flame, Zap, Award, Video, PlusCircle, AlertCircle,
  TrendingUp, Droplets, Sun, Waves, Pause, Volume2, VolumeX,
  Target, Trophy, ZapOff, MapPin, Copy, Share, Maximize2, Minimize2, Sparkles, Youtube, Search, MessageSquare, Lock
} from 'lucide-react';

interface WorkoutDisplayProps {
  workout: Workout;
  student: Student;
  onFinish: (updatedWorkout: Workout) => void;
  onProgressUpdate?: (updatedWorkout: Workout) => void; 
  onRegenerate: () => void;
}

export const WorkoutDisplay: React.FC<WorkoutDisplayProps> = ({ workout, student, onFinish, onProgressUpdate, onRegenerate }) => {
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);
  const [showXpFeedback, setShowXpFeedback] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<{ message: string, type: 'heart' | 'info' | 'lock' } | null>(null);
  
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem(`favorites_${student.id}`);
    return saved ? JSON.parse(saved) : [];
  });

  const [exercisesState, setExercisesState] = useState<Exercise[]>(workout.exercises);

  useEffect(() => {
    localStorage.setItem(`favorites_${student.id}`, JSON.stringify(favorites));
  }, [favorites, student.id]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 2500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const isFree = student.plan === 'FREE' || student.isTrial;

  const handleOpenVideo = (index: number) => {
    if (isFree && (student.bonusTokens || 0) <= 0) {
      setToast({ message: "Vídeo bloqueado no plano Free. Faça upgrade! 🔒", type: 'lock' });
      return;
    }
    setActiveVideoIndex(index);
  };

  const toggleExercise = (index: number) => {
    const newState = [...exercisesState];
    newState[index] = { ...newState[index], completed: !newState[index].completed };
    setExercisesState(newState);
    if (onProgressUpdate) onProgressUpdate({ ...workout, exercises: newState });
  };

  const toggleFavorite = (exerciseName: string) => {
    const isAdding = !favorites.includes(exerciseName);
    setFavorites(prev => isAdding ? [...prev, exerciseName] : prev.filter(name => name !== exerciseName));
    if (isAdding) setToast({ message: `${exerciseName} favoritado! 🦈`, type: 'heart' });
  };

  const handleFinishWorkout = () => {
    setShowXpFeedback(true);
    setTimeout(() => onFinish({ ...workout, exercises: exercisesState, status: 'FINALIZADO' }), 2500);
  };

  const getEmbedUrl = (url?: string) => {
    if (!url) return null;
    let videoId = '';
    if (url.includes('v=')) videoId = url.split('v=')[1].split('&')[0];
    else if (url.includes('youtu.be/')) videoId = url.split('youtu.be/')[1].split('?')[0];
    return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : null;
  };

  const completedCount = exercisesState.filter(ex => ex.completed).length;
  const workoutProgress = Math.round((completedCount / exercisesState.length) * 100);
  const xpGained = 100 + (workout.location !== 'ACADEMIA' ? 20 : 0);

  return (
    <div className="space-y-8 pb-60 animate-in fade-in slide-in-from-bottom-10 duration-1000">
      
      {toast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[210] animate-in slide-in-from-top-10 fade-in duration-300">
          <div className={`px-6 py-3 rounded-full shadow-2xl border flex items-center gap-3 backdrop-blur-xl ${
            toast.type === 'lock' ? 'bg-amber-500 text-white border-amber-400' : 
            toast.type === 'heart' ? 'bg-rose-500 text-white border-rose-400' : 'bg-slate-900 text-white border-slate-700'
          }`}>
            {toast.type === 'lock' ? <Lock size={16} /> : toast.type === 'heart' ? <Heart size={16} fill="currentColor" /> : <Info size={16} />}
            <span className="text-[10px] font-black uppercase tracking-widest">{toast.message}</span>
          </div>
        </div>
      )}

      {showXpFeedback && (
        <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-slate-950/95 backdrop-blur-3xl animate-in fade-in zoom-in duration-500">
           <div className="w-32 h-32 bg-orange-500 rounded-[3rem] flex items-center justify-center text-white shadow-[0_0_80px_rgba(249,115,22,0.6)] animate-bounce">
              <Sparkles size={64} fill="currentColor" />
           </div>
           <div className="mt-8 text-center space-y-2">
              <h3 className="text-4xl font-black text-white uppercase italic tracking-tighter">Oxe, Tu é Fera!</h3>
              <p className="text-orange-400 font-black text-xl">+{xpGained} XP</p>
           </div>
        </div>
      )}

      {/* Header Treino */}
      <div className="relative group bg-slate-950 rounded-[3.5rem] p-10 text-white overflow-hidden shadow-2xl border border-white/10">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-orange-600 rounded-full blur-[120px] opacity-50"></div>
        <div className="relative z-10 flex flex-col gap-8">
          <div className="flex justify-between items-start">
            <div className="space-y-3">
              <span className="bg-orange-500/20 text-orange-400 text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-orange-500/30">
                {isFree ? 'Degustação Free' : 'Hype Mode On'}
              </span>
              <h2 className="text-5xl font-black tracking-tighter leading-none italic uppercase">{workout.muscleGroup}</h2>
              <div className="flex items-center gap-3 text-white/40">
                <MapPin size={14} className="text-cyan-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">{workout.location}</span>
              </div>
            </div>
          </div>
          <div className="h-4 bg-white/5 rounded-full overflow-hidden p-1 border border-white/10">
             <div className="h-full bg-gradient-to-r from-orange-500 to-cyan-500 rounded-full transition-all duration-1000" style={{ width: `${workoutProgress}%` }}></div>
          </div>
        </div>
      </div>

      {/* Lista de Exercícios */}
      <div className="space-y-6">
        {exercisesState.map((ex, idx) => (
          <div key={idx} className={`bg-white rounded-[2.8rem] border-2 transition-all p-8 ${ex.completed ? 'opacity-50 grayscale' : 'border-slate-50 shadow-sm'}`}>
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-6">
                <button onClick={() => toggleExercise(idx)} className={`w-16 h-16 rounded-[2rem] flex items-center justify-center transition-all ${ex.completed ? 'bg-emerald-500 text-white' : 'bg-slate-950 text-white'}`}>
                  {ex.completed ? <Check size={36} strokeWidth={4} /> : <Zap size={28} className="text-orange-400" />}
                </button>
                <div>
                  <h4 className="text-2xl font-black uppercase tracking-tighter">{ex.name}</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{ex.sets} Sets • {ex.reps} Reps</p>
                </div>
              </div>
              <button onClick={() => toggleFavorite(ex.name)} className={`p-2 rounded-full ${favorites.includes(ex.name) ? 'text-rose-500' : 'text-slate-200'}`}>
                <Heart size={22} fill={favorites.includes(ex.name) ? "currentColor" : "none"} />
              </button>
            </div>
            
            <button 
              onClick={() => handleOpenVideo(idx)}
              className={`w-full py-5 rounded-[2rem] flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-widest ${isFree ? 'bg-slate-100 text-slate-400' : 'bg-slate-900 text-white'}`}
            >
              {isFree ? <><Lock size={16} /> Ver Vídeo (Pro Only)</> : <><Play size={18} fill="currentColor" /> Play Reference</>}
            </button>
          </div>
        ))}
      </div>

      <div className="fixed bottom-24 left-8 right-8 z-40 max-w-4xl mx-auto">
        <button onClick={handleFinishWorkout} className="w-full bg-slate-950 text-white font-black py-7 rounded-[3rem] shadow-2xl flex items-center justify-center gap-4 uppercase tracking-[0.2em] text-xs">
          <Award size={24} className="text-orange-400" /> Finalizar Sessão
        </button>
      </div>
    </div>
  );
};
