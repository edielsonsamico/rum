
export type TrainingLocation = 'ACADEMIA' | 'BOA_VIAGEM' | 'JAQUEIRA' | 'CASA';

export type StudentLevel = 
  | 'MARCO_ZERO' | 'BRISA' | 'ARRECIFE'
  | 'MARE_ALTA' | 'MANGUEBEAT' | 'PONTAL'
  | 'TUBARAO_PRO' | 'LENDA_URBANA' | 'IMORTAL';

export type TrainerCategory = 'GUIA_DO_CAIS' | 'MESTRE_DO_MANGUE' | 'CAPITAO_DO_ARRECIFE' | 'LENDA_DA_ORLA';

export type PlanTier = 'FREE' | 'SILVER' | 'GOLD' | 'PLATINUM' | 'DIAMOND';

export type HealthStatus = 'PENDENTE' | 'APTO' | 'INAPTO';

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlockedAt: string;
}

export interface PersonalTrainer {
  id: string;
  name: string;
  category: TrainerCategory;
  bio: string;
  photoUrl: string;
  specialties: string[];
  basePriceHomeOffice: number;
  basePriceRemote: number;
  whatsapp: string;
  instagram?: string;
  isTrial?: boolean;
  trialStartDate?: string;
  bonusTokens?: number; 
}

export interface WeatherDay {
  date: string;
  temp: number;
  condition: string;
  alert: boolean;
  idealHours: string[];
  uvIndex: string;
}

export interface PlanConfig {
  tier: PlanTier;
  label: string;
  price: number;
  allowedTrainerCategories: TrainerCategory[];
  features: {
    hasChat: boolean;
    hasVideo: boolean;
    hasSocialLinks: boolean;
    hasPriority: boolean;
    maxLevelCategory: 'INICIANTE' | 'INTERMEDIARIO' | 'AVANCADO';
  };
}

export interface Team {
  id: string;
  trainerId: string; // Vínculo com o professor criador
  name: string;
  description: string;
  color: string;
  createdAt: string;
}

export interface Schedule {
  id: string;
  studentId: string;
  date: string;
  time: string;
  type: string;
  status: 'PENDENTE' | 'CONFIRMADO' | 'CANCELADO';
}

export interface Student {
  id: string;
  trainerId: string; // Vínculo com o professor criador
  name: string;
  email: string;
  cpf: string; 
  goal: string;
  injuries: string;
  level: StudentLevel;
  plan: PlanTier;
  planStartDate: string;
  healthStatus: HealthStatus;
  teamId?: string;
  personalIds: string[]; 
  photoUrl?: string;
  whatsapp?: string;
  telegram?: string;
  lastWorkoutDate?: string;
  energyLevel?: number;
  notes?: string;
  bonusClassesGiven: number;
  age?: number;
  profession?: string;
  instagram?: string;
  isTrial?: boolean;
  trialStartDate?: string;
  bonusTokens?: number; 
  xp: number;
  currentStreak: number;
  badges: Badge[];
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  load: string;
  rest: string;
  description: string;
  videoUrl?: string;
  completed?: boolean;
}

export interface Workout {
  id: string;
  studentId: string;
  date: string;
  location: TrainingLocation;
  muscleGroup: string;
  duration: number;
  exercises: Exercise[];
  climateAdvice: string;
  hydrationAlerts: string[];
  coachFeedback?: string;
  status: 'EM_ANDAMENTO' | 'FINALIZADO';
}
