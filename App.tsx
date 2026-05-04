
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { WorkoutGenerator } from './components/WorkoutGenerator';
import { StudentProfile } from './components/StudentProfile';
import { WorkoutDisplay } from './components/WorkoutDisplay';
import { StudentForm } from './components/StudentForm';
import { ChatView } from './components/ChatView';
import { AICoach } from './components/AICoach';
import { PlanManagement } from './components/PlanManagement';
import { TeamManagement } from './components/TeamManagement';
import { TrainerManagement } from './components/TrainerManagement';
import { PaymentFlow } from './components/PaymentFlow';
import { TrainerSelection } from './components/TrainerSelection';
import { MasterSchedule } from './components/MasterSchedule';
import { TrainerProfile } from './components/TrainerProfile';
import { LoginView } from './components/LoginView';
import { PresentationView } from './components/PresentationView';
import { Student, Workout, PlanConfig, PlanTier, Team, PersonalTrainer, Schedule, Badge } from './types';
import { ShieldAlert, MessageCircle, LogOut, Search, UserX, AlertTriangle, RefreshCw } from 'lucide-react';

const STORAGE_KEYS = {
  AUTH: 'recife_pro_auth_v4',
  STUDENTS: 'recife_pro_students_v4',
  WORKOUTS: 'recife_pro_workouts_v4',
  PLANS: 'recife_pro_plans_v4',
  TEAMS: 'recife_pro_teams_v4',
  TRAINERS: 'recife_pro_trainers_v4',
  TRAINER_NAME: 'recife_pro_trainer_name_v4'
};

const INITIAL_TRAINERS: PersonalTrainer[] = [
  { 
    id: 't1', 
    name: 'Beto "Arrecife"', 
    category: 'GUIA_DO_CAIS', 
    bio: 'Especialista em iniciantes na orla.', 
    photoUrl: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=150&q=80', 
    specialties: ['Perda de Peso', 'Adaptação'], 
    basePriceHomeOffice: 120, 
    basePriceRemote: 60,
    whatsapp: '81988887777',
    instagram: 'beto_arrecife'
  },
];

const INITIAL_STUDENTS: Student[] = [];
const INITIAL_WORKOUTS: Workout[] = [];
const INITIAL_TEAMS: Team[] = [];

const INITIAL_PLANS: PlanConfig[] = [
  { tier: 'FREE', label: 'Conta Free', price: 0, allowedTrainerCategories: ['GUIA_DO_CAIS'], features: { hasChat: false, hasVideo: false, hasSocialLinks: false, hasPriority: false, maxLevelCategory: 'INICIANTE' } },
  { tier: 'SILVER', label: 'Silver', price: 99, allowedTrainerCategories: ['GUIA_DO_CAIS'], features: { hasChat: false, hasVideo: false, hasSocialLinks: false, hasPriority: false, maxLevelCategory: 'INICIANTE' } },
];

const App: React.FC = () => {
  const [auth, setAuth] = useState<{ role: 'trainer' | 'student'; email: string } | null>(() => {
    const savedAuth = localStorage.getItem(STORAGE_KEYS.AUTH);
    if (!savedAuth) return null;
    
    const parsedAuth = JSON.parse(savedAuth);
    const savedStudents = localStorage.getItem(STORAGE_KEYS.STUDENTS);
    const studentsArr: Student[] = savedStudents ? JSON.parse(savedStudents) : [];
    
    if (parsedAuth.role === 'student') {
      const exists = studentsArr.some(s => s.email.trim().toLowerCase() === parsedAuth.email.trim().toLowerCase());
      if (!exists) {
        localStorage.removeItem(STORAGE_KEYS.AUTH);
        return null;
      }
    }
    return parsedAuth;
  });

  const [activeView, setActiveView] = useState<'dashboard' | 'generator' | 'profile' | 'view-old-workout' | 'add-student' | 'chat' | 'plans' | 'teams' | 'trainers' | 'payment' | 'trainer-selection' | 'ai-coach' | 'master-schedule' | 'trainer-profile' | 'presentation'>('dashboard');
  const [showLogin, setShowLogin] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);
  const [pendingPlan, setPendingPlan] = useState<PlanTier | null>(null);
  const [trainerName, setTrainerName] = useState(() => localStorage.getItem(STORAGE_KEYS.TRAINER_NAME) || 'Beto Arrecife');
  
  const [plans] = useState<PlanConfig[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PLANS);
    return saved ? JSON.parse(saved) : INITIAL_PLANS;
  });

  const [trainers, setTrainers] = useState<PersonalTrainer[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TRAINERS);
    return saved ? JSON.parse(saved) : INITIAL_TRAINERS;
  });

  const [teams, setTeams] = useState<Team[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TEAMS);
    return saved ? JSON.parse(saved) : INITIAL_TEAMS;
  });

  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.STUDENTS);
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [recentWorkouts, setRecentWorkouts] = useState<Workout[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.WORKOUTS);
    return saved ? JSON.parse(saved) : INITIAL_WORKOUTS;
  });

  // Filtragem de dados baseada no Professor Logado
  const myStudents = auth?.role === 'trainer' 
    ? students.filter(s => s.trainerId === auth.email) 
    : [];
    
  const myTeams = auth?.role === 'trainer'
    ? teams.filter(t => t.trainerId === auth.email)
    : [];

  useEffect(() => {
    if (auth) {
      const cleanEmail = auth.email.trim().toLowerCase();
      
      if (auth.role === 'student') {
        const student = students.find(s => s.email.trim().toLowerCase() === cleanEmail);
        if (student) {
          setSelectedStudent(student);
          if (activeView === 'dashboard') setActiveView('profile');
        } else {
          // Bloqueio Total: Aluno não cadastrado é deslogado na hora
          setAuth(null);
          setSelectedStudent(null);
          setActiveView('dashboard');
        }
      } else if (auth.role === 'trainer') {
        // Master accounts
        const isMaster = cleanEmail === 'mestre@demo.com' || cleanEmail === 'edielsonr@gmail.com';
        const trainerExists = trainers.some(t => t.email?.trim().toLowerCase() === cleanEmail) || isMaster;
        
        if (!trainerExists && trainers.length > 0) {
           // Se quiser restringir trainers também:
           // setAuth(null);
           // setActiveView('dashboard');
        }
      }
    }
  }, [auth, students, trainers, activeView]);

  useEffect(() => {
    if (auth) localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(auth));
    else localStorage.removeItem(STORAGE_KEYS.AUTH);
  }, [auth]);

  useEffect(() => localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students)), [students]);
  useEffect(() => localStorage.setItem(STORAGE_KEYS.WORKOUTS, JSON.stringify(recentWorkouts)), [recentWorkouts]);
  useEffect(() => localStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(teams)), [teams]);
  useEffect(() => localStorage.setItem(STORAGE_KEYS.TRAINERS, JSON.stringify(trainers)), [trainers]);
  useEffect(() => localStorage.setItem(STORAGE_KEYS.TRAINER_NAME, trainerName), [trainerName]);

  const handleLogin = (role: 'trainer' | 'student', email: string) => {
    const cleanEmail = email.trim().toLowerCase();
    
    if (role === 'student') {
      const studentExists = students.some(s => s.email.trim().toLowerCase() === cleanEmail);
      if (!studentExists) {
        alert(`❌ ACESSO NEGADO: O e-mail ${cleanEmail} não está cadastrado como aluno. Peça ao seu Professor para te adicionar primeiro.`);
        return;
      }
    }

    if (role === 'trainer') {
      const isMaster = cleanEmail === 'mestre@demo.com' || cleanEmail === 'edielsonr@gmail.com';
      const trainerExists = trainers.some(t => t.email?.trim().toLowerCase() === cleanEmail) || isMaster;
      
      // No modo trial/demo, permitimos o login de treinadores novos, 
      // mas se já houver treinadores cadastrados, podemos ser mais restritivos.
      // Por enquanto, apenas avisamos se não for master nem cadastrado.
    }

    setAuth({ role, email: cleanEmail });
    setActiveView(role === 'trainer' ? 'dashboard' : 'profile');
  };

  const handleLogout = () => {
    setAuth(null);
    setSelectedStudent(null);
    setActiveView('dashboard');
  };

  const handleUpdateStudent = (updatedStudent: Student) => {
    setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
    if (selectedStudent?.id === updatedStudent.id) setSelectedStudent(updatedStudent);
  };

  const handleUpdateWorkout = (updatedWorkout: Workout) => {
    if (!updatedWorkout.studentId) return;
    setRecentWorkouts(prev => {
      const filtered = prev.filter(w => w.id !== updatedWorkout.id);
      return [updatedWorkout, ...filtered];
    });
    setSelectedWorkout(updatedWorkout);
  };

  const handleFinishWorkout = (updatedWorkout: Workout) => {
    const finalWorkout: Workout = { ...updatedWorkout, status: 'FINALIZADO' };
    handleUpdateWorkout(finalWorkout);
    if (selectedStudent) {
      const xpGained = 100 + (finalWorkout.location !== 'ACADEMIA' ? 20 : 0);
      handleUpdateStudent({ 
        ...selectedStudent, 
        lastWorkoutDate: finalWorkout.date,
        xp: (selectedStudent.xp || 0) + xpGained,
        currentStreak: (selectedStudent.currentStreak || 0) + 1
      });
    }
    setActiveView(auth?.role === 'student' ? 'profile' : 'dashboard');
  };

  const handleResetAllData = () => {
    if (window.confirm("⚠️ ATENÇÃO: Isso apagará TODOS os alunos, treinos e squads do seu sistema. Deseja continuar?")) {
      setStudents([]);
      setRecentWorkouts([]);
      setTeams([]);
      localStorage.removeItem(STORAGE_KEYS.STUDENTS);
      localStorage.removeItem(STORAGE_KEYS.WORKOUTS);
      localStorage.removeItem(STORAGE_KEYS.TEAMS);
      alert("✅ Sistema reiniciado com sucesso.");
      setActiveView('dashboard');
    }
  };

  if (!auth) {
    if (showLogin) {
      return <LoginView onLogin={handleLogin} />;
    }
    return <PresentationView onStart={() => setShowLogin(true)} />;
  }

  if (auth.role === 'student' && !selectedStudent) {
    return (
      <div className="fixed inset-0 bg-slate-50 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-24 h-24 bg-white rounded-[2.5rem] shadow-xl flex items-center justify-center text-orange-500 mb-6 border-2 border-orange-100">
           <UserX size={48} />
        </div>
        <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter italic leading-none">Oxe! Cadê Tu?</h2>
        <p className="text-sm font-medium text-slate-500 mt-4 max-w-xs">O e-mail <span className="text-slate-900 font-bold">{auth.email}</span> não está vinculado a nenhum mestre.</p>
        <button onClick={() => window.location.reload()} className="mt-8 bg-orange-500 text-white font-black py-4 px-8 rounded-2xl flex items-center justify-center gap-2 uppercase text-[10px] tracking-widest"><RefreshCw size={16} /> Tentar Atualizar</button>
        <button onClick={handleLogout} className="mt-4 text-slate-400 font-black uppercase text-[9px]">Sair</button>
      </div>
    );
  }

  return (
    <Layout activeView={activeView} onViewChange={setActiveView} canAccessCoach={!!selectedStudent} userRole={auth.role}>
      {auth.role === 'trainer' ? (
        <>
          {activeView === 'dashboard' && <Dashboard students={myStudents} teams={myTeams} onSelectStudent={(s) => { setSelectedStudent(s); setActiveView('profile'); }} onStartWorkout={(s) => { setSelectedStudent(s); setActiveView('generator'); }} onAddStudent={() => setActiveView('add-student')} onOpenPlans={() => setActiveView('plans')} onOpenTrainers={() => setActiveView('trainers')} onDeleteStudent={(id) => setStudents(prev => prev.filter(s => s.id !== id))} />}
          {activeView === 'generator' && selectedStudent && <WorkoutGenerator student={selectedStudent} onComplete={(w) => { handleUpdateWorkout(w); setActiveView('dashboard'); }} onCancel={() => setActiveView('dashboard')} />}
          {activeView === 'add-student' && <StudentForm trainerId={auth.email} onSave={(s) => { setStudents(prev => [s, ...prev]); setSelectedStudent(s); setActiveView('profile'); }} onCancel={() => setActiveView('dashboard')} plans={plans} trainers={trainers} teams={myTeams} />}
          {activeView === 'trainer-profile' && <TrainerProfile name={trainerName} onNameChange={setTrainerName} studentsCount={myStudents.length} activeSquads={myTeams.length} plans={plans} students={myStudents} onBack={() => setActiveView('dashboard')} onLogout={handleLogout} onResetAllData={handleResetAllData} />}
          {activeView === 'teams' && <TeamManagement trainerId={auth.email} teams={teams} students={students} onUpdateTeams={setTeams} onBack={() => setActiveView('dashboard')} />}
          {activeView === 'trainers' && <TrainerManagement trainers={trainers} onUpdateTrainers={setTrainers} onBack={() => setActiveView('dashboard')} onDeleteTrainer={(id) => setTrainers(prev => prev.filter(t => t.id !== id))} />}
        </>
      ) : (
        <>
           {(activeView === 'dashboard' || activeView === 'profile') && selectedStudent && (
             <StudentProfile 
               student={selectedStudent} 
               allStudents={students} 
               planConfig={plans.find(p => p.tier === selectedStudent.plan) || INITIAL_PLANS[0]} 
               plans={plans} 
               workouts={recentWorkouts.filter(w => w.studentId === selectedStudent.id)} 
               currentPersonals={trainers.filter(t => selectedStudent.personalIds.includes(t.id))} 
               onBack={() => {}} 
               onStartWorkout={() => { 
                 const current = recentWorkouts.find(w => w.studentId === selectedStudent.id && w.status === 'EM_ANDAMENTO'); 
                 if (current) { 
                   setSelectedWorkout(current); 
                   setActiveView('view-old-workout'); 
                 } else {
                   setActiveView('generator');
                 } 
               }} 
               onViewWorkout={(w) => { setSelectedWorkout(w); setActiveView('view-old-workout'); }} 
               onUpdateStudent={handleUpdateStudent} 
               onUpdateWorkout={handleUpdateWorkout} 
               onOpenChat={() => setActiveView('chat')} 
               onUpgradePlan={(tier) => { setPendingPlan(tier); setActiveView('payment'); }} 
               onOpenTrainerSelection={() => {}} 
               isStudentView={true} 
               onLogout={handleLogout} 
             />
           )}
        </>
      )}
      {activeView === 'ai-coach' && selectedStudent && <AICoach student={selectedStudent} onBack={() => setActiveView(auth.role === 'student' ? 'profile' : 'dashboard')} />}
      {activeView === 'profile' && selectedStudent && auth.role === 'trainer' && <StudentProfile student={selectedStudent} allStudents={students} planConfig={plans.find(p => p.tier === selectedStudent.plan) || INITIAL_PLANS[0]} plans={plans} workouts={recentWorkouts.filter(w => w.studentId === selectedStudent.id)} currentPersonals={trainers.filter(t => selectedStudent.personalIds.includes(t.id))} onBack={() => setActiveView('dashboard')} onStartWorkout={() => setActiveView('generator')} onViewWorkout={(w) => { setSelectedWorkout(w); setActiveView('view-old-workout'); }} onUpdateStudent={handleUpdateStudent} onUpdateWorkout={handleUpdateWorkout} onOpenChat={() => setActiveView('chat')} onUpgradePlan={(tier) => { setPendingPlan(tier); setActiveView('payment'); }} onOpenTrainerSelection={() => setActiveView('trainer-selection')} onDeleteStudent={(id) => setStudents(prev => prev.filter(s => s.id !== id))} />}
      {activeView === 'chat' && selectedStudent && <ChatView student={selectedStudent} onBack={() => setActiveView('profile')} />}
      {activeView === 'presentation' && <PresentationView onStart={() => setActiveView('dashboard')} />}
      {activeView === 'payment' && selectedStudent && pendingPlan && <PaymentFlow student={selectedStudent} planTier={pendingPlan} price={plans.find(p => p.tier === pendingPlan)?.price || 0} onSuccess={() => { handleUpdateStudent({ ...selectedStudent, plan: pendingPlan, planStartDate: new Date().toISOString() }); setPendingPlan(null); setActiveView('profile'); }} onCancel={() => setActiveView('profile')} />}
      {activeView === 'view-old-workout' && selectedWorkout && selectedStudent && <WorkoutDisplay key={selectedWorkout.id} workout={selectedWorkout} student={selectedStudent} onFinish={handleFinishWorkout} onProgressUpdate={handleUpdateWorkout} onRegenerate={() => setActiveView('generator')} />}
    </Layout>
  );
};

export default App;
