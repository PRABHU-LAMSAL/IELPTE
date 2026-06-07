# IELPTE — IELTS & PTE Practice Platform (Frontend MVP)

A modern computer-based English test practice platform built with Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/login` | Login form (demo — redirects to dashboard) |
| `/dashboard` | Student dashboard |
| `/dashboard/tests` | Mock tests list |
| `/dashboard/profile` | Profile page |
| `/test/reading/[testId]` | Reading test exam interface |
| `/results/[testId]` | Test results page |

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** components
- **lucide-react** icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
/app              # Next.js App Router pages
/components       # Reusable UI components
  /ui             # shadcn/ui primitives
  /layout         # Navbar, Sidebar, DashboardHeader
  /dashboard      # DashboardCard, ScoreCard
  /test           # Timer, QuestionCard, TestNavigation
/data             # Dummy static data
/hooks            # useCountdown, useTestSession
/lib              # Utilities
/types            # TypeScript types
```

## Design

- Navy sidebar (`#1A2B4B`) inspired by professional admin dashboards
- Light gray surface (`#F8FAFC`) with white cards
- Blue accent for primary actions and active states
- Exam-focused reading test layout with question navigator

## Notes

This is a **frontend-only MVP** with dummy data. No backend, authentication, database, or AI features are included yet.
