
export interface LessonPart {
  id: string;
  title: string;
  isCompleted: boolean;
}

export interface CourseModule {
  id: string;
  title: string;
  parts: LessonPart[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface SentenceBuilderTask {
  words: string[];
  correctSentence: string;
  hint: string;
}

export interface LessonContent {
  title: string;
  explanation: string;
  formula: string;
  subCategories: { name: string; description: string; example: string }[];
  examples: string[];
  mistakes: { wrong: string; right: string; why: string }[];
  quiz: QuizQuestion[];
  sentenceBuilder: SentenceBuilderTask[];
  speakingLines: string[];
}
