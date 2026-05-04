
import React, { useState } from 'react';
import { PersonalTrainer, TrainerCategory } from '../types';
import { 
  ChevronLeft, Plus, Trash2, Edit3, Save, User, 
  MapPin, Video, MessageCircle, Instagram, Send, Link, Globe,
  Image as ImageIcon, DollarSign, Tag, X, Check, Award
} from 'lucide-react';

interface TrainerManagementProps {
  trainers: PersonalTrainer[];
  onUpdateTrainers: (trainers: PersonalTrainer[]) => void;
  onBack: () => void;
  onDeleteTrainer: (id: string) => void;
}

export const TrainerManagement: React.FC<TrainerManagementProps> = ({ trainers, onUpdateTrainers, onBack, onDeleteTrainer }) => {
  const [showForm, setShowForm] = useState(false);
  const [editingTrainer, setEditingTrainer] = useState<PersonalTrainer | null>(null);
  const [newSpecialty, setNewSpecialty] = useState('');
  
  const [formData, setFormData] = useState<Partial<PersonalTrainer>>({
    name: '',
    category: 'GUIA_DO_CAIS',
    bio: '',
    photoUrl: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=150&q=80',
    basePriceHomeOffice: 100,
    basePriceRemote: 50,
    specialties: ['Musculação', 'Funcional'],
    whatsapp: '',
    instagram: '',
    telegram: '',
    linkedin: ''
  });

  const validateWhatsapp = (phone: string) => {
    const clean = phone.replace(/\D/g, '');
    return clean.length >= 10 && clean.length <= 11;
  };

  const handleNameChange = (value: string) => {
    const onlyLetters = value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');
    setFormData({ ...formData, name: onlyLetters });
  };

  const handleWhatsappChange = (value: string) => {
    const numericValue = value.replace(/\D/g, '').slice(0, 11);
    setFormData({ ...formData, whatsapp: numericValue });
  };

  const addSpecialty = () => {
    if (!newSpecialty.trim()) return;
    const currentSpecialties = formData.specialties || [];
    if (!currentSpecialties.includes(newSpecialty.trim())) {
      setFormData({ ...formData, specialties: [...currentSpecialties, newSpecialty.trim()] });
    }
    setNewSpecialty('');
  };

  const removeSpecialty = (spec: string) => {
    setFormData({ ...formData, specialties: (formData.specialties || []).filter(s => s !== spec) });
  };

  const handleSave = () => {
    if (!formData.name || formData.name.trim().length < 3) {
      return alert("⚠️ O nome profissional deve conter apenas letras e ter pelo menos 3 caracteres!");
    }
    
    if (!formData.whatsapp) return alert("⚠️ WhatsApp é obrigatório para contato direto com os alunos!");
    
    if (!validateWhatsapp(formData.whatsapp)) {
      return alert("⚠️ O WhatsApp deve conter o DDD e o número (10 ou 11 dígitos no total).");
    }
    
    if (editingTrainer) {
      const updatedList = trainers.map(t => t.id === editingTrainer.id ? { ...t, ...formData } as PersonalTrainer : t);
      onUpdateTrainers(updatedList);
    } else {
      const newTrainer: PersonalTrainer = {
        ...formData,
        id: crypto.randomUUID(),
      } as PersonalTrainer;
      onUpdateTrainers([...trainers, newTrainer]);
    }
    
    setShowForm(false);
    setEditingTrainer(null);
  };

  const openEdit = (trainer: PersonalTrainer) => {
    setEditingTrainer(trainer);
    setFormData(trainer);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCreate = () => {
    setEditingTrainer(null);
    setFormData({
      name: '',
      category: 'GUIA_DO_CAIS',
      bio: '',
      photoUrl: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=150&q=80',
      basePriceHomeOffice: 100,
      basePriceRemote: 50,
      specialties: ['Musculação'],
      whatsapp: '',
      instagram: '',
      telegram: '',
      linkedin: ''
    });
    setShowForm(true);
  };

  return (
    <div className="space-y-6 pb-40 animate-in fade-in duration-500">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors"><ChevronLeft size={24} /></button>
          <div className="flex flex-col">
            <h2 className="text-xl font-bold text-slate-800 tracking-tight">Líderes de Squad</h2>
            <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest">Gestão de Equipe Recife Pro</span>
          </div>
        </div>
        {!showForm && (
          <button 
            onClick={openCreate} 
            className="p-4 bg-slate-900 text-white rounded-[1.5rem] active:scale-90 shadow-2xl shadow-slate-200 transition-all border-t-2 border-white/10"
          >
            <Plus size={24} strokeWidth={3} />
          </button>
        )}
      </div>

      {showForm ? (
        <div className="bg-white p-8 rounded-[3.5rem] border shadow-2xl space-y-8 animate-in slide-in-from-top-4 duration-500">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white shadow-lg">
                  <User size={20} />
               </div>
               <h3 className="font-black uppercase text-sm tracking-tighter text-slate-800">{editingTrainer ? 'Editar Treinador' : 'Novo Recrutamento'}</h3>
            </div>
            <button onClick={() => setShowForm(false)} className="text-[10px] font-black uppercase text-slate-400 hover:text-rose-500 transition-colors">Cancelar</button>
          </div>
          
          <div className="space-y-6">
            {/* Foto URL Preview */}
            <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-[2.5rem] border border-slate-100">
               <div className="w-20 h-20 bg-white rounded-3xl overflow-hidden shadow-md border-4 border-white shrink-0">
                  <img src={formData.photoUrl} className="w-full h-full object-cover" onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/150')} />
               </div>
               <div className="flex-1 space-y-2">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-1"><ImageIcon size={10}/> URL da Foto</label>
                  <input 
                    type="text" 
                    value={formData.photoUrl} 
                    onChange={e => setFormData({...formData, photoUrl: e.target.value})}
                    placeholder="Link da imagem..."
                    className="w-full bg-white p-3 rounded-xl text-[10px] font-bold border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/10" 
                  />
               </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2 flex items-center gap-1"><User size={10}/> Nome Profissional *</label>
              <input type="text" placeholder="Ex: Roberto Silva" value={formData.name} onChange={e => handleNameChange(e.target.value)} className="w-full bg-slate-50 p-4 rounded-2xl text-xs font-bold focus:outline-none border border-slate-100" />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2 flex items-center gap-1"><Globe size={10}/> Categoria de Atuação</label>
              <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as TrainerCategory})} className="w-full bg-slate-50 p-4 rounded-2xl text-xs font-black uppercase border border-slate-100 appearance-none cursor-pointer">
                <option value="GUIA_DO_CAIS">GUIA DO CAIS (Bronze)</option>
                <option value="MESTRE_DO_MANGUE">MESTRE DO MANGUE (Silver)</option>
                <option value="CAPITAO_DO_ARRECIFE">CAPITÃO DO ARRECIFE (Gold)</option>
                <option value="LENDA_DA_ORLA">LENDA DA ORLA (Diamond)</option>
              </select>
            </div>

            {/* Especialidades */}
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2 flex items-center gap-1"><Tag size={10}/> Especialidades</label>
              <div className="flex gap-2">
                <input 
                  type="text" value={newSpecialty} onChange={e => setNewSpecialty(e.target.value)}
                  placeholder="Ex: HIIT"
                  className="flex-1 bg-slate-50 p-4 rounded-2xl text-xs font-bold border border-slate-100 focus:outline-none" 
                />
                <button onClick={addSpecialty} className="bg-slate-900 text-white px-6 rounded-2xl text-[10px] font-black uppercase active:scale-95">Add</button>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {formData.specialties?.map(s => (
                  <span key={s} className="bg-orange-50 text-orange-600 px-3 py-1.5 rounded-xl text-[9px] font-black uppercase flex items-center gap-2 border border-orange-100">
                    {s} <button onClick={() => removeSpecialty(s)}><X size={10}/></button>
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-1">
                 <label className="text-[9px] font-black text-slate-400 uppercase ml-2">WhatsApp Direct *</label>
                 <div className="relative">
                   <MessageCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-500" size={14} />
                   <input 
                    type="text" 
                    inputMode="numeric"
                    placeholder="81 9XXXX XXXX" 
                    value={formData.whatsapp} 
                    onChange={e => handleWhatsappChange(e.target.value)} 
                    className="w-full bg-slate-50 p-4 pl-10 rounded-2xl text-xs font-bold border border-slate-100" 
                   />
                 </div>
               </div>
               <div className="space-y-1">
                 <label className="text-[9px] font-black text-slate-400 uppercase ml-2">Instagram (Handle)</label>
                 <div className="relative">
                   <Instagram className="absolute left-4 top-1/2 -translate-y-1/2 text-rose-500" size={14} />
                   <input type="text" placeholder="@perfil" value={formData.instagram} onChange={e => setFormData({...formData, instagram: e.target.value})} className="w-full bg-slate-50 p-4 pl-10 rounded-2xl text-xs font-bold border border-slate-100" />
                 </div>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-1">
                 <label className="text-[9px] font-black text-slate-400 uppercase ml-2 flex items-center gap-1"><DollarSign size={10}/> Home Office / Hora</label>
                 <input type="number" value={formData.basePriceHomeOffice} onChange={e => setFormData({...formData, basePriceHomeOffice: Number(e.target.value)})} className="w-full bg-slate-50 p-4 rounded-2xl text-xs font-bold border border-slate-100" />
               </div>
               <div className="space-y-1">
                 <label className="text-[9px] font-black text-slate-400 uppercase ml-2 flex items-center gap-1"><Video size={10}/> Remoto / Sessão</label>
                 <input type="number" value={formData.basePriceRemote} onChange={e => setFormData({...formData, basePriceRemote: Number(e.target.value)})} className="w-full bg-slate-50 p-4 rounded-2xl text-xs font-bold border border-slate-100" />
               </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Bio Profissional / Pitch</label>
              <textarea placeholder="Especialista em treinos na areia, foco em emagrecimento..." value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})} className="w-full bg-slate-50 p-4 rounded-2xl text-xs font-medium border border-slate-100 min-h-[100px] focus:outline-none" />
            </div>
          </div>
          
          <button 
            onClick={handleSave} 
            className="w-full bg-slate-900 text-white font-black py-6 rounded-[2.5rem] uppercase tracking-[0.2em] text-xs shadow-2xl active:scale-95 transition-all border-t-2 border-white/10"
          >
            {editingTrainer ? 'Salvar Alterações' : 'Contratar Agora'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {trainers.length > 0 ? trainers.map(t => (
            <div key={t.id} className="bg-white p-7 rounded-[3.5rem] border border-slate-50 shadow-[0_15px_35px_-10px_rgba(0,0,0,0.05)] hover:shadow-xl transition-all group overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex items-start justify-between relative z-10">
                <div className="flex items-center gap-5">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-[2rem] overflow-hidden border-4 border-white shadow-lg">
                       <img src={t.photoUrl} className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 bg-white p-1.5 rounded-xl shadow-md border border-slate-100">
                      <Check className="text-emerald-500" size={14} strokeWidth={4} />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 text-lg uppercase tracking-tighter leading-none mb-1">{t.name}</h4>
                    <div className="flex flex-wrap gap-2 mt-2">
                       <span className={`text-[7px] font-black uppercase px-2 py-0.5 rounded-full ${
                         t.category === 'LENDA_DA_ORLA' ? 'bg-slate-900 text-white' : 
                         t.category === 'CAPITAO_DO_ARRECIFE' ? 'bg-cyan-100 text-cyan-600' :
                         t.category === 'MESTRE_DO_MANGUE' ? 'bg-emerald-100 text-emerald-600' :
                         'bg-orange-100 text-orange-600'
                       }`}>
                         {t.category.replace(/_/g, ' ')}
                       </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => openEdit(t)} 
                    className="p-3 bg-white text-slate-400 rounded-2xl hover:text-cyan-500 hover:shadow-lg active:scale-90 transition-all border border-slate-100"
                  >
                    <Edit3 size={18} />
                  </button>
                  <button 
                    onClick={() => {
                      if (window.confirm(`Deseja realmente remover o treinador ${t.name}?`)) {
                        onDeleteTrainer(t.id);
                      }
                    }} 
                    className="p-3 bg-white text-slate-400 rounded-2xl hover:text-rose-500 hover:shadow-lg active:scale-75 transition-all border border-slate-100"
                    title="Remover Treinador"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                 <p className="text-[11px] text-slate-500 font-medium leading-relaxed italic line-clamp-2">"{t.bio}"</p>
                 
                 <div className="flex flex-wrap gap-1.5">
                   {t.specialties.map(spec => (
                     <span key={spec} className="bg-slate-50 text-slate-400 px-2 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border border-slate-100">
                       {spec}
                     </span>
                   ))}
                 </div>

                 <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-50">
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-500">
                          <MessageCircle size={16} />
                       </div>
                       <span className="text-[9px] font-black text-slate-600 uppercase">R$ {t.basePriceHomeOffice} / Pres.</span>
                    </div>
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 bg-cyan-50 rounded-xl flex items-center justify-center text-cyan-500">
                          <Video size={16} />
                       </div>
                       <span className="text-[9px] font-black text-slate-600 uppercase">R$ {t.basePriceRemote} / Remoto</span>
                    </div>
                 </div>
              </div>
            </div>
          )) : (
            <div className="py-24 text-center space-y-4 bg-white rounded-[3.5rem] border-2 border-dashed border-slate-100 flex flex-col items-center justify-center">
               <div className="w-20 h-20 bg-slate-50 rounded-[2.5rem] flex items-center justify-center text-slate-200">
                  <Award size={48} />
               </div>
               <div className="space-y-1">
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Nenhum Líder Cadastrado</p>
                  <p className="text-[9px] text-slate-300 font-bold uppercase">Comece a montar sua elite profissional.</p>
               </div>
               <button onClick={openCreate} className="mt-4 px-10 py-4 bg-slate-900 text-white rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest shadow-xl">Contratar Primeiro Líder</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
