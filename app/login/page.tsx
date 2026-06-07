"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthBrandMotion, AuthPageMotion } from "@/components/auth/auth-page-motion";

export default function LoginPage() {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen">
      <AuthBrandMotion>
      <div className="flex flex-1 flex-col justify-between bg-navy p-12 text-white">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold">IELPTE</span>
        </div>

        <div>
          <h2 className="text-3xl font-bold leading-tight">
            Practice like it&apos;s exam day.
          </h2>
          <p className="mt-4 max-w-md text-white/60 leading-relaxed">
            Access timed mock tests, track your progress, and build confidence
            in a realistic computer-based test environment.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              { value: "12K+", label: "Students" },
              { value: "890K+", label: "Tests Taken" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-white/10 p-4 backdrop-blur-sm"
              >
                <p className="text-2xl font-bold text-accent-light">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-white/50">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm text-white/40">
          © 2026 IELPTE Practice Platform
        </p>
      </div>
      </AuthBrandMotion>

      <div className="flex flex-1 items-center justify-center bg-surface p-6">
        <AuthPageMotion>
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-navy">IELPTE</span>
          </div>

          <Card className="border-border/60 shadow-card">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl">Welcome back</CardTitle>
              <CardDescription>
                Sign in to continue your practice session
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    defaultValue="alex.chen@example.com"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <button
                      type="button"
                      className="text-xs text-accent hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    defaultValue="password"
                    required
                  />
                </div>
                <Button type="submit" variant="navy" className="w-full">
                  Sign in
                </Button>
              </form>

              <p className="mt-6 text-center text-sm text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link href="/login" className="font-medium text-accent hover:underline">
                  Sign up free
                </Link>
              </p>
            </CardContent>
          </Card>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Demo mode — any credentials will redirect to the dashboard.
          </p>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            Institute admin?{" "}
            <Link
              href="/admin/login"
              className="font-medium text-accent hover:underline"
            >
              Admin portal
            </Link>
          </p>
        </div>
        </AuthPageMotion>
      </div>
    </div>
  );
}
