import { create } from 'zustand';

export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  metadata?: {
    career?: string;
    roadmap?: RoadmapData;
    resources?: Resource[];
    milestones?: Milestone[];
  };
}

export interface RoadmapData {
  title: string;
  timeline: string;
  steps: RoadmapStep[];
}

export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  duration: string;
  priority: 'low' | 'medium' | 'high';
  resources?: string[];
}

export interface Resource {
  id: string;
  title: string;
  url: string;
  type: 'course' | 'article' | 'video' | 'certification';
  provider?: string;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}

interface ChatState {
  messages: Message[];
  isLoading: boolean;
  currentCareer: string | null;
  generatedRoadmap: RoadmapData | null;
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  setLoading: (loading: boolean) => void;
  setCurrentCareer: (career: string) => void;
  setGeneratedRoadmap: (roadmap: RoadmapData) => void;
  clearChat: () => void;
}

const initialMessage: Message = {
  id: '1',
  content: "Hi! I'm your AI career counselor. I can help you explore career paths, create personalized learning plans, and answer questions about your professional journey. What would you like to know?",
  role: 'assistant',
  timestamp: new Date(),
};

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [initialMessage],
  isLoading: false,
  currentCareer: null,
  generatedRoadmap: null,
  
  addMessage: (message) => {
    const newMessage: Message = {
      ...message,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
    };
    set((state) => ({
      messages: [...state.messages, newMessage]
    }));
  },
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setCurrentCareer: (career) => set({ currentCareer: career }),
  
  setGeneratedRoadmap: (roadmap) => set({ generatedRoadmap: roadmap }),
  
  clearChat: () => set({ 
    messages: [initialMessage],
    currentCareer: null,
    generatedRoadmap: null
  }),
}));
