
import React, { useState } from 'react';
import { Team, Student } from '../types';
import { ChevronLeft, Plus, Users, Trash2, Edit3, Palette, Shield, Save, X } from 'lucide-react';

interface TeamManagementProps {
  teams: Team[];
  students: Student[];
  onUpdateTeams: (teams: Team[]) => void;
  onBack: () => void;
  trainerId: string; // Injetado pelo App
}

export const TeamManagement: React.FC<TeamManagementProps> = ({ teams, students, onUpdateTeams, onBack, trainerId }) => {
  const [showForm, setShowForm] = useState(false);
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);
  const [formData, setFormData] = useState({ name: '', description: '', color: '#f97316' });

  const handleOpenCreate = () => {
    setEditingTeam(null);
    setFormData({ name: '', description: '', color: '#f97316' });
    setShowForm(true);
  };

  const handleSave = () => {
    if (!formData.name.trim()) return alert("⚠️ O nome do Squad é obrigatório!");
    
    if (editingTeam) {
      const updatedTeams = teams.map(t => t.id === editingTeam.id ? { ...t, ...formData } : t);
      onUpdateTeams(updatedTeams);
    } else {
      const newTeam: Team = {
        id: crypto.randomUUID(),
        trainerId: trainerId, // Marca o dono do squad
        name: formData.name,
        description: formData.description,
        color: formData.color,
        createdAt: new Date().toISOString()
      };
      onUpdateTeams([...teams, newTeam]);
    }
    setShowForm(false);
  };

  const handleDeleteTeam = (id: string) => {
    if (window.confirm("Deseja realmente excluir este Squad?")) {
      onUpdateTeams(teams.filter(t => t.id !== id));
    }
  };

  // Filtramos apenas as equipes do mestre logado para a visualização
  const myTeams = teams.filter(t => t.trainerId === trainerId);

  return (
    <div className="space-y-6 pb-40">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 -ml-2 text-slate-600"><ChevronLeft size={24} /></button>
          <h2 className="text-xl font-bold text-slate-800">Meus Squads</h2>
        </div>
        {!showForm && <button onClick={handleOpenCreate} className="p-3 bg-slate-900 text-white rounded-2xl shadow-xl"><Plus size={20} strokeWidth={4} /></button>}
      </div>

      {showForm && (
        <div className="bg-white p-7 rounded-[3rem] border shadow-2xl space-y-6">
          <div className="flex justify-between items-center"><h3 className="text-sm font-black uppercase">{editingTeam ? 'Editar Squad' : 'Novo Squad Pro'}</h3></div>
          <div className="space-y-4">
            <input type="text" placeholder="Nome do Squad" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-50 border rounded-2xl p-4 text-xs font-bold" />
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border">
              <input type="color" value={formData.color} onChange={e => setFormData({...formData, color: e.target.value})} className="w-12 h-12 border-none bg-transparent cursor-pointer" />
              <span className="text-[10px] font-bold text-slate-600 uppercase">Escolha a cor do Squad</span>
            </div>
          </div>
          <button onClick={handleSave} className="w-full bg-slate-900 text-white font-black py-5 rounded-[2rem] text-xs uppercase tracking-widest shadow-xl flex items-center justify-center gap-2"><Save size={16} /> Salvar Squad</button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {myTeams.length > 0 ? myTeams.map(team => (
          <div key={team.id} className="bg-white p-6 rounded-[2.5rem] border shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full" style={{ backgroundColor: team.color }}></div>
            <div className="flex justify-between items-start">
              <h4 className="text-lg font-black text-slate-800 uppercase">{team.name}</h4>
              <div className="flex gap-1">
                <button onClick={() => handleDeleteTeam(team.id)} className="p-2 text-rose-500"><Trash2 size={18} /></button>
              </div>
            </div>
          </div>
        )) : (
          <div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed flex flex-col items-center gap-4">
            <p className="text-xs font-black text-slate-400 uppercase">Nenhum Squad Cadastrado</p>
          </div>
        )}
      </div>
    </div>
  );
};
