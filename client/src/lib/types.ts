export type Madhhab = 'shafii' | 'hanafi' | 'maliki' | 'hanbali';
export type Role = 'imam' | 'mamum';

export interface Lesson {
  id: string;
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
  content: string; // Markdown supported
  contentAr?: string;
  durationMinutes: number;
  isCompleted: boolean;
  arabicTerm?: string;
  fiqhNotes?: {
    shafii?: string;
    hanafi?: string;
    maliki?: string;
    hanbali?: string;
  };
  fiqhNotesAr?: {
    shafii?: string;
    hanafi?: string;
    maliki?: string;
    hanbali?: string;
  };
  quiz?: {
    question: string;
    options: string[];
    correctAnswer: number;
  };
}

export interface Module {
  id: string;
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
  lessons: Lesson[];
}

export interface LearningPath {
  id: string;
  madhhab: Madhhab;
  role: Role;
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
  modules: Module[];
}

export interface UserProgress {
  completedLessonIds: string[];
  currentLessonId: string | null;
  selectedMadhhab: Madhhab | null;
  selectedRole: Role | null;
}
