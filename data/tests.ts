import type { MockTest } from "@/types";

export const mockTests: MockTest[] = [
  {
    id: "reading-01",
    title: "Academic Reading Mock Test 1",
    module: "reading",
    duration: 60,
    questionCount: 40,
    difficulty: "medium",
    status: "not_started",
    description:
      "Full-length academic reading test with three passages and 40 questions.",
  },
  {
    id: "reading-02",
    title: "Academic Reading Mock Test 2",
    module: "reading",
    duration: 60,
    questionCount: 40,
    difficulty: "hard",
    status: "completed",
    description:
      "Advanced reading comprehension covering scientific and historical topics.",
  },
  {
    id: "listening-01",
    title: "Listening Mock Test 1",
    module: "listening",
    duration: 30,
    questionCount: 40,
    difficulty: "medium",
    status: "not_started",
    description: "Four sections covering conversations and academic lectures.",
  },
  {
    id: "writing-01",
    title: "Writing Task 1 & 2 Practice",
    module: "writing",
    duration: 60,
    questionCount: 2,
    difficulty: "medium",
    status: "in_progress",
    description: "Practice report writing and essay tasks with timed conditions.",
  },
];

export const testCategories = [
  {
    id: "reading",
    title: "Reading",
    description: "Academic & General Training passages",
    icon: "BookOpen",
    testCount: 12,
    color: "bg-blue-50 text-blue-700",
  },
  {
    id: "listening",
    title: "Listening",
    description: "Audio-based comprehension tasks",
    icon: "Headphones",
    testCount: 10,
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    id: "writing",
    title: "Writing",
    description: "Task 1 reports and Task 2 essays",
    icon: "PenLine",
    testCount: 8,
    color: "bg-amber-50 text-amber-700",
  },
  {
    id: "speaking",
    title: "Speaking",
    description: "Coming soon — interview practice",
    icon: "Mic",
    testCount: 0,
    color: "bg-slate-100 text-slate-500",
    disabled: true,
  },
];

export const landingStats = [
  { label: "Active Students", value: "12,400+" },
  { label: "Mock Tests Taken", value: "890K+" },
  { label: "Average Score Improvement", value: "1.2 bands" },
  { label: "Practice Hours Logged", value: "2.1M+" },
];

export const landingFeatures = [
  {
    title: "Real Exam Interface",
    description:
      "Practice in a computer-based test environment that mirrors real IELTS and PTE exam software.",
    icon: "Monitor",
  },
  {
    title: "Timed Mock Tests",
    description:
      "Build exam stamina with accurate countdown timers and section-based time limits.",
    icon: "Timer",
  },
  {
    title: "Instant Results",
    description:
      "Get detailed score breakdowns immediately after completing each practice test.",
    icon: "BarChart3",
  },
  {
    title: "Progress Tracking",
    description:
      "Monitor your improvement over time with score history and performance analytics.",
    icon: "TrendingUp",
  },
  {
    title: "Question Navigator",
    description:
      "Jump between questions easily — just like the real computer-delivered test.",
    icon: "LayoutGrid",
  },
  {
    title: "Multiple Test Types",
    description:
      "Cover all modules: Reading, Listening, and Writing with more coming soon.",
    icon: "Layers",
  },
];
