import dynamic from "next/dynamic";

const LandingPageContent = dynamic(
  () =>
    import("@/components/landing/landing-page-content").then(
      (mod) => mod.LandingPageContent
    ),
  {
    loading: () => (
      <div className="flex min-h-screen items-center justify-center bg-surface">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
      </div>
    ),
  }
);

export default function LandingPage() {
  return <LandingPageContent />;
}
