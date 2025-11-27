import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Madhhab, Role } from './types';

interface AppState {
  // User Preferences
  madhhab: Madhhab | null;
  role: Role | null;
  hasOnboarded: boolean;
  language: 'en' | 'ar';

  // Progress
  completedLessons: string[];
  currentLessonId: string | null;
  
  // Actions
  setMadhhab: (madhhab: Madhhab) => void;
  setRole: (role: Role) => void;
  toggleLanguage: () => void;
  completeOnboarding: () => void;
  markLessonComplete: (lessonId: string) => void;
  setCurrentLesson: (lessonId: string) => void;
  resetProgress: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      madhhab: null,
      role: null,
      hasOnboarded: false,
      language: 'en',
      completedLessons: [],
      currentLessonId: null,

      setMadhhab: (madhhab) => set({ madhhab }),
      setRole: (role) => set({ role }),
      toggleLanguage: () => set((state) => ({ language: state.language === 'en' ? 'ar' : 'en' })),
      completeOnboarding: () => set({ hasOnboarded: true }),
      
      markLessonComplete: (lessonId) => 
        set((state) => ({
          completedLessons: state.completedLessons.includes(lessonId) 
            ? state.completedLessons 
            : [...state.completedLessons, lessonId]
        })),
        
      setCurrentLesson: (lessonId) => set({ currentLessonId: lessonId }),
      
      resetProgress: () => set({ 
        madhhab: null, 
        role: null, 
        hasOnboarded: false, 
        language: 'en',
        completedLessons: [], 
        currentLessonId: null 
      }),
    }),
    {
      name: 'sallu-storage',
    }
  )
);
