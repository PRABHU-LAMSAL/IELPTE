import type { AdminActivity, TopPerformer, UpcomingTest } from "@/types/admin";

export const adminDashboardStats = {
  totalStudents: 2840,
  activeStudents: 1924,
  mockTestsTaken: 15620,
  averageScore: 6.8,
  systemStatus: "operational" as const,
};

export const recentActivity: AdminActivity[] = [
  {
    id: "a1",
    type: "submission",
    message: "Alex Chen completed Academic Reading Mock Test 1",
    timestamp: "2026-05-29T08:15:00Z",
  },
  {
    id: "a2",
    type: "registration",
    message: "New student registered: Sunita Gurung",
    timestamp: "2026-05-29T07:42:00Z",
  },
  {
    id: "a3",
    type: "test_created",
    message: "Listening Mock Test 4 published",
    timestamp: "2026-05-28T16:30:00Z",
  },
  {
    id: "a4",
    type: "submission",
    message: "Rohan Karki scored Band 7.5 on Writing Task 2",
    timestamp: "2026-05-28T14:20:00Z",
  },
  {
    id: "a5",
    type: "alert",
    message: "Batch IELTS-A morning session starts in 2 hours",
    timestamp: "2026-05-28T06:00:00Z",
  },
];

export const topPerformers: TopPerformer[] = [
  {
    id: "s1",
    name: "Alex Chen",
    batch: "IELTS-A",
    bandScore: 7.5,
    testsCompleted: 24,
  },
  {
    id: "s2",
    name: "Sunita Gurung",
    batch: "IELTS-B",
    bandScore: 7.0,
    testsCompleted: 18,
  },
  {
    id: "s3",
    name: "Rohan Karki",
    batch: "IELTS-A",
    bandScore: 7.0,
    testsCompleted: 21,
  },
  {
    id: "s4",
    name: "Anita Thapa",
    batch: "PTE-1",
    bandScore: 6.5,
    testsCompleted: 15,
  },
];

export const upcomingTests: UpcomingTest[] = [
  {
    id: "t1",
    title: "Academic Reading Mock Test 3",
    module: "reading",
    scheduledAt: "2026-05-30T09:00:00Z",
    batch: "IELTS-A",
  },
  {
    id: "t2",
    title: "Listening Mock Test 2",
    module: "listening",
    scheduledAt: "2026-05-30T14:00:00Z",
    batch: "IELTS-B",
  },
  {
    id: "t3",
    title: "Writing Task 1 & 2 Practice",
    module: "writing",
    scheduledAt: "2026-05-31T10:00:00Z",
    batch: "PTE-1",
  },
];

export const performanceChartData = [
  { month: "Jan", score: 6.2 },
  { month: "Feb", score: 6.4 },
  { month: "Mar", score: 6.5 },
  { month: "Apr", score: 6.6 },
  { month: "May", score: 6.8 },
];

export const studentGrowthData = [
  { month: "Jan", students: 2100 },
  { month: "Feb", students: 2280 },
  { month: "Mar", students: 2450 },
  { month: "Apr", students: 2620 },
  { month: "May", students: 2840 },
];
