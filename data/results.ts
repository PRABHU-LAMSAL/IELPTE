import type { RecentScore, StudentStats, TestResult } from "@/types";

export const studentStats: StudentStats = {
  testsCompleted: 24,
  averageScore: 78,
  studyHours: 42,
  currentStreak: 7,
};

export const recentScores: RecentScore[] = [
  {
    id: "score-1",
    testTitle: "Academic Reading Mock Test 2",
    module: "reading",
    score: 32,
    bandScore: 7.0,
    date: "2026-05-27",
  },
  {
    id: "score-2",
    testTitle: "Listening Mock Test 3",
    module: "listening",
    score: 35,
    bandScore: 7.5,
    date: "2026-05-25",
  },
  {
    id: "score-3",
    testTitle: "Academic Reading Mock Test 1",
    module: "reading",
    score: 28,
    bandScore: 6.5,
    date: "2026-05-22",
  },
  {
    id: "score-4",
    testTitle: "Listening Mock Test 1",
    module: "listening",
    score: 30,
    bandScore: 6.5,
    date: "2026-05-20",
  },
];

export const latestResult: TestResult = {
  id: "result-reading-01",
  testId: "reading-01",
  testTitle: "Academic Reading — Mock Test 1",
  module: "reading",
  score: 80,
  totalQuestions: 10,
  correctAnswers: 8,
  incorrectAnswers: 2,
  unanswered: 0,
  timeSpentSeconds: 2847,
  completedAt: "2026-05-29T08:15:00Z",
  bandScore: 7.5,
};

export const dashboardNavItems = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Mock Tests", href: "/dashboard/tests", icon: "FileText", badge: 4 },
  { label: "Results", href: "/results/reading-01", icon: "BarChart3" },
  { label: "Profile", href: "/dashboard/profile", icon: "User" },
];

export const dummyStudent = {
  name: "Alex Chen",
  email: "alex.chen@example.com",
  targetBand: 7.5,
  examDate: "2026-08-15",
};
