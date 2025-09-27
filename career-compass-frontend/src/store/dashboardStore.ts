import { create } from 'zustand';

export interface CareerGoal {
  id: string;
  title: string;
  description: string;
  targetDate: string;
  progress: number;
  status: 'active' | 'completed' | 'paused';
  milestones: Milestone[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Milestone {
  id: string;
  careerGoalId: string;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  tags?: string[];
}

interface DashboardState {
  careerGoals: CareerGoal[];
  selectedGoal: CareerGoal | null;
  isLoading: boolean;
  addCareerGoal: (goal: Omit<CareerGoal, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateCareerGoal: (id: string, updates: Partial<CareerGoal>) => void;
  deleteCareerGoal: (id: string) => void;
  setSelectedGoal: (goal: CareerGoal | null) => void;
  updateMilestone: (id: string, updates: Partial<Milestone>) => void;
  setLoading: (loading: boolean) => void;
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  careerGoals: [],
  selectedGoal: null,
  isLoading: false,
  
  addCareerGoal: (goal) => {
    const newGoal: CareerGoal = {
      ...goal,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    set((state) => ({
      careerGoals: [...state.careerGoals, newGoal]
    }));
  },
  
  updateCareerGoal: (id, updates) => {
    set((state) => ({
      careerGoals: state.careerGoals.map(goal =>
        goal.id === id ? { ...goal, ...updates, updatedAt: new Date() } : goal
      )
    }));
  },
  
  deleteCareerGoal: (id) => {
    set((state) => ({
      careerGoals: state.careerGoals.filter(goal => goal.id !== id),
      selectedGoal: state.selectedGoal?.id === id ? null : state.selectedGoal
    }));
  },
  
  setSelectedGoal: (goal) => set({ selectedGoal: goal }),
  
  updateMilestone: (id, updates) => {
    set((state) => ({
      careerGoals: state.careerGoals.map(goal => ({
        ...goal,
        milestones: goal.milestones.map(milestone =>
          milestone.id === id ? { ...milestone, ...updates } : milestone
        )
      }))
    }));
  },
  
  setLoading: (loading) => set({ isLoading: loading }),
}));
