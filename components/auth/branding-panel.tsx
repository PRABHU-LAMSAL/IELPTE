import {
  BarChart3,
  Building2,
  CheckCircle2,
  GraduationCap,
  Layers,
  Shield,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface BrandingPanelProps {
  headline: string;
  subtext: string;
  features: string[];
  className?: string;
}

export function BrandingPanel({
  headline,
  subtext,
  features,
  className,
}: BrandingPanelProps) {
  return (
    <div
      className={cn(
        "relative flex flex-1 flex-col justify-between overflow-hidden bg-navy p-10 text-white lg:p-12",
        className
      )}
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
      </div>

      {/* Logo */}
      <div className="relative flex items-center gap-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent shadow-lg shadow-accent/20">
          <GraduationCap className="h-5 w-5 text-white" />
        </div>
        <div>
          <span className="text-lg font-bold">IELPTE</span>
          <p className="text-[10px] font-medium uppercase tracking-widest text-white/40">
            Admin Console
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="relative my-10 flex-1 lg:my-12">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-sm">
          <Shield className="h-3.5 w-3.5 text-accent-light" />
          Secure admin access
        </div>

        <h1 className="mt-4 max-w-lg text-3xl font-bold leading-tight tracking-tight lg:text-4xl">
          {headline}
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-white/60">
          {subtext}
        </p>

        <ul className="mt-8 space-y-3">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-3 text-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/20">
                <CheckCircle2 className="h-3.5 w-3.5 text-accent-light" />
              </span>
              <span className="text-white/80">{feature}</span>
            </li>
          ))}
        </ul>

        {/* Dashboard illustration placeholder */}
        <DashboardIllustration />
      </div>

      <p className="relative text-sm text-white/40">
        Trusted by institutes &amp; education partners worldwide
      </p>
    </div>
  );
}

function DashboardIllustration() {
  return (
    <div className="relative mt-10 hidden max-w-lg lg:block">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-md">
        {/* Mock header */}
        <div className="mb-3 flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <span className="text-[10px] text-white/40">Admin Dashboard</span>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { icon: Users, label: "Students", value: "2,840" },
            { icon: Layers, label: "Tests", value: "156" },
            { icon: BarChart3, label: "Avg Score", value: "7.2" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-white/10 p-3 backdrop-blur-sm"
            >
              <item.icon className="mb-2 h-4 w-4 text-accent-light" />
              <p className="text-sm font-bold">{item.value}</p>
              <p className="text-[10px] text-white/50">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Chart placeholder */}
        <div className="mt-3 rounded-xl bg-white/10 p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-medium text-white/60">
              Registration Trends
            </span>
            <Building2 className="h-3.5 w-3.5 text-white/40" />
          </div>
          <div className="flex h-16 items-end justify-between gap-1 px-1">
            {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
              <div
                key={i}
                className="w-full rounded-t bg-gradient-to-t from-accent to-accent-light opacity-80"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        {/* Table rows placeholder */}
        <div className="mt-3 space-y-1.5">
          {[1, 2].map((row) => (
            <div
              key={row}
              className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2"
            >
              <div className="h-6 w-6 rounded-full bg-white/20" />
              <div className="flex-1 space-y-1">
                <div className="h-2 w-24 rounded bg-white/20" />
                <div className="h-1.5 w-16 rounded bg-white/10" />
              </div>
              <div className="h-5 w-12 rounded-full bg-success/30" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
