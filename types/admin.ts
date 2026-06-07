export type AdminStudentStatus = "active" | "inactive" | "blocked";

export type TestPublishStatus = "published" | "draft" | "scheduled";

export type QuestionModule = "reading" | "listening" | "writing" | "speaking";

export type QuestionDifficulty = "easy" | "medium" | "hard";

export interface AdminNavItem {
  label: string;
  href?: string;
  icon: string;
  badge?: number;
  disabled?: boolean;
  children?: AdminNavItem[];
}

export interface AdminStudent {
  id: string;
  name: string;
  email: string;
  phone: string;
  batch: string;
  branch: string;
  status: AdminStudentStatus;
  testsCompleted: number;
  averageBand: number;
  lastActive: string;
  joinedAt: string;
}

export interface AdminBatch {
  id: string;
  name: string;
  studentCount: number;
  schedule: string;
  teacher: string;
}

export interface AdminMockTest {
  id: string;
  title: string;
  module: QuestionModule;
  duration: number;
  questionCount: number;
  difficulty: QuestionDifficulty;
  status: TestPublishStatus;
  attempts: number;
  scheduledAt?: string;
  createdAt: string;
}

export interface AdminQuestion {
  id: string;
  module: QuestionModule;
  type: string;
  topic: string;
  difficulty: QuestionDifficulty;
  tags: string[];
  usedInTests: number;
  createdAt: string;
}

export interface AdminResult {
  id: string;
  studentName: string;
  studentId: string;
  testTitle: string;
  module: QuestionModule;
  score: number;
  bandScore: number;
  timeSpent: string;
  completedAt: string;
}

export interface AdminActivity {
  id: string;
  type: "submission" | "registration" | "test_created" | "alert";
  message: string;
  timestamp: string;
}

export interface TopPerformer {
  id: string;
  name: string;
  batch: string;
  bandScore: number;
  testsCompleted: number;
}

export interface UpcomingTest {
  id: string;
  title: string;
  module: QuestionModule;
  scheduledAt: string;
  batch: string;
}
