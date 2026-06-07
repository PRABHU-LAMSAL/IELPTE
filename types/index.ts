export type TestModule = "reading" | "listening" | "writing" | "speaking";

export type TestStatus = "not_started" | "in_progress" | "completed";

export interface MockTest {
  id: string;
  title: string;
  module: TestModule;
  duration: number;
  questionCount: number;
  difficulty: "easy" | "medium" | "hard";
  status: TestStatus;
  description: string;
}

export interface QuestionOption {
  id: string;
  label: string;
  text: string;
}

export interface Question {
  id: number;
  passageId: number;
  questionText: string;
  options: QuestionOption[];
  correctAnswerId: string;
}

export interface ReadingPassage {
  id: number;
  title: string;
  content: string;
}

export interface TestResult {
  id: string;
  testId: string;
  testTitle: string;
  module: TestModule;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unanswered: number;
  timeSpentSeconds: number;
  completedAt: string;
  bandScore: number;
}

export interface StudentStats {
  testsCompleted: number;
  averageScore: number;
  studyHours: number;
  currentStreak: number;
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
}

export interface RecentScore {
  id: string;
  testTitle: string;
  module: TestModule;
  score: number;
  bandScore: number;
  date: string;
}
