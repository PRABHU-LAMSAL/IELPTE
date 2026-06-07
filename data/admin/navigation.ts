import type { AdminNavItem } from "@/types/admin";

export const adminNavSections: AdminNavItem[] = [
  {
    label: "Dashboard",
    href: "/admin/dashboard",
    icon: "LayoutDashboard",
  },
  {
    label: "Students",
    icon: "Users",
    children: [
      { label: "All Students", href: "/admin/students", icon: "UserCircle" },
      { label: "Batches", href: "/admin/students/batches", icon: "Layers" },
      {
        label: "Results",
        href: "/admin/results",
        icon: "BarChart3",
        badge: 12,
      },
    ],
  },
  {
    label: "Mock Tests",
    icon: "FileText",
    children: [
      { label: "Tests", href: "/admin/tests", icon: "ClipboardList" },
      {
        label: "Question Bank",
        href: "/admin/question-bank",
        icon: "Database",
      },
      {
        label: "Audio Library",
        href: "/admin/audio",
        icon: "Headphones",
        disabled: true,
      },
    ],
  },
  {
    label: "Analytics",
    href: "/admin/analytics",
    icon: "TrendingUp",
    disabled: true,
  },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: "Settings",
    disabled: true,
  },
];

export const dummyAdmin = {
  name: "Priya Sharma",
  email: "admin@ielpte.edu",
  role: "Institute Admin",
};
