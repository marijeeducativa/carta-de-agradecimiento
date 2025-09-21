
export enum Competency {
  ORAL_COMPREHENSION = 'Comprensión oral',
  ORAL_PRODUCTION = 'Producción oral',
  WRITTEN_COMPREHENSION = 'Comprensión escrita',
  WRITTEN_PRODUCTION = 'Producción escrita',
  GRAMMAR = 'Gramática y Ortografía',
  EXTRA = 'Actividad Extra'
}

export enum QuestionType {
    MULTIPLE_CHOICE = 'mcq',
    TRUE_FALSE = 'tf',
    WRITTEN_RESPONSE = 'written',
    JUSTIFY = 'justify',
}

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  options?: string[];
  answer: string | boolean;
  points: number;
  feedback_correct: string;
  feedback_incorrect: string;
}

export interface Activity {
  id: string;
  title: string;
  competency: Competency;
  instructions: string;
  content?: string; // For reading text
  questions?: Question[];
  youtubeId?: string;
  isHomework?: boolean;
}

export interface ClassSession {
  id: number;
  week: number;
  day: number;
  title: string;
  objective: string;
  activities: Activity[];
}
