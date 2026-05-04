
import React, { useState } from 'react';
import { Student, StudentLevel, PlanTier, PlanConfig, Team, PersonalTrainer } from '../types';
import { 
  ChevronLeft, ChevronRight, Save, User, Mail, CreditCard, Users, 
  CheckCircle2, MessageCircle, Instagram, Link, Camera, Target, 
  Activity, AlertCircle, Heart, Dumbbell, Sparkles, MapPin, Hash,
  Flame, Zap, Loader2
} from 'lucide-react';

interface StudentFormProps {
  onSave: (student: Student) => void;
  onCancel: () => void;
  plans: PlanConfig[];
  trainers: PersonalTrainer[];
  teams: Team[];
  trainerId: string; // Injetado pelo App
}

type OnboardingStep = 1 | 2 | 3;

export const StudentForm: React.FC<StudentFormProps> = ({ onSave, onCancel, plans, trainers, teams, trainerId }) => {
  const [step, setStep] = useState<OnboardingStep>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    goal: 'Condicionamento Físico',
    level: 'MARCO_ZERO' as StudentLevel,
    plan: 'FREE' as PlanTier,
    teamId: '',
    personalIds: [] as string[],
    injuries: '',
    whatsapp: '',
    telegram: '',
    instagram: '',
    photoUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=150&q=80',
    age: 25,
    profession: ''
  });

  const GOALS = [
    { id: 'Emagrecimento', label: 'Queimar Calorias', icon: <Flame size={20} className="text-orange-500" /> },
    { id: 'Hipertrofia', label: 'Ganhar Massa', icon: <Dumbbell size={20} className="text-cyan-500" /> },
    { id: 'Funcional', label: 'Saúde & Longevidade', icon: <Heart size={20} className="text-rose-500" /> },
    { id: 'Performance', label: 'Alta Performance', icon: <Zap size={20} className="text-yellow-500" /> }
  ];

  const LEVELS: { id: StudentLevel; label: string; desc: string }[] = [
    { id: 'MARCO_ZERO', label: 'Marco Zero', desc: 'Iniciante total' },
    { id: 'ARRECIFE', label: 'Arrecife', desc: 'Já treina um pouco' },
    { id: 'TUBARAO_PRO', label: 'Tubarão Pro', desc: 'Nível avançado' }
  ];

  const nextStep = () => {
    if (step === 1) {
      if (!formData.name || !formData.email || !formData.whatsapp) {
        alert("⚠️ Ei! Preencha os campos obrigatórios para continuar.");
        return;
      }
    }
    setStep((prev) => (prev + 1) as OnboardingStep);
  };

  const prevStep = () => setStep((prev) => (prev - 1) as OnboardingStep);

  const handleSubmit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    
    const newStudent: Student = {
      ...formData,
      id: crypto.randomUUID(),
      trainerId: trainerId, // Marca o dono do registro
      cpf: '',
      healthStatus: 'APTO',
      planStartDate: new Date().toISOString(),
      bonusClassesGiven: 0,
      xp: 0,
      currentStreak: 0,
      badges: []
    };

    onSave(newStudent);
    setTimeout(() => setIsSubmitting(false), 500);
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between px-2">
        <button type="button" onClick={onCancel} className="p-3 bg-white rounded-2xl border shadow-sm"><ChevronLeft size={20} /></button>
        <div className="flex gap-2">
          {[1, 2, 3].map(s => <div key={s} className={`h-1.5 rounded-full transition-all ${step >= s ? 'w-8 bg-orange-500' : 'w-3 bg-slate-200'}`}></div>)}
        </div>
        <div className="w-10"></div>
      </div>

      <div className="px-2 space-y-1">
        <h2 className="text-3xl font-black text-slate-900 uppercase italic">
          {step === 1 ? 'Identidade' : step === 2 ? 'Perfil Físico' : 'Squad & Plano'}
        </h2>
      </div>

      <div className="bg-white p-8 rounded-[3rem] border shadow-xl space-y-6">
        {step === 1 && (
          <div className="space-y-6">
            <InputField label="Nome do Atleta *" value={formData.name} onChange={(v: string) => setFormData({...formData, name: v})} placeholder="Ex: Pedro de Olinda" />
            <InputField label="E-mail *" type="email" value={formData.email} onChange={(v: string) => setFormData({...formData, email: v})} placeholder="atleta@recife.com" />
            <InputField label="WhatsApp *" value={formData.whatsapp} onChange={(v: string) => setFormData({...formData, whatsapp: v})} placeholder="81 9XXXX XXXX" />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3">
              {GOALS.map(g => (
                <button key={g.id} type="button" onClick={() => setFormData({...formData, goal: g.id})} className={`p-4 rounded-[1.8rem] border-2 text-left ${formData.goal === g.id ? 'border-orange-500 bg-orange-50' : 'border-slate-50 bg-slate-50 opacity-60'}`}>
                  {g.icon}
                  <span className="text-[10px] font-black uppercase mt-2 block">{g.label}</span>
                </button>
              ))}
            </div>
            <textarea value={formData.injuries} onChange={e => setFormData({...formData, injuries: e.target.value})} placeholder="Alguma lesão ou observação importante?" className="w-full bg-slate-50 border rounded-2xl p-4 text-xs" />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <label className="text-[10px] font-black uppercase text-slate-400">Escolha o Squad</label>
            <div className="flex gap-2 overflow-x-auto pb-2">
              <button onClick={() => setFormData({...formData, teamId: ''})} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase border ${!formData.teamId ? 'bg-orange-500 text-white' : 'bg-slate-50'}`}>Nenhum</button>
              {teams.map(t => (
                <button key={t.id} onClick={() => setFormData({...formData, teamId: t.id})} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase border flex items-center gap-2 ${formData.teamId === t.id ? 'bg-slate-900 text-white' : 'bg-slate-50'}`}>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: t.color }}></div> {t.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-4">
        {step > 1 && <button onClick={prevStep} className="px-6 py-5 bg-white border rounded-[2rem] font-black text-xs uppercase">Voltar</button>}
        {step < 3 ? (
          <button onClick={nextStep} className="flex-1 bg-slate-900 text-white font-black py-5 rounded-[2rem] text-xs uppercase tracking-widest">Avançar</button>
        ) : (
          <button disabled={isSubmitting} onClick={handleSubmit} className="flex-1 bg-orange-500 text-white font-black py-5 rounded-[2rem] text-xs uppercase tracking-widest flex justify-center items-center">
            {isSubmitting ? <Loader2 className="animate-spin" /> : 'Criar Aluno Visse?'}
          </button>
        )}
      </div>
    </div>
  );
};

const InputField = ({ label, value, onChange, placeholder, type = "text" }: any) => (
  <div className="space-y-1">
    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">{label}</label>
    <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="w-full bg-slate-50 border rounded-2xl p-4 text-sm font-bold focus:outline-none" />
  </div>
);
