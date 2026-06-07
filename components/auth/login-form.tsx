"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/auth/input-field";
import { cn } from "@/lib/utils";

interface LoginFormProps {
  onSubmit?: (data: {
    email: string;
    password: string;
    rememberMe: boolean;
  }) => void | Promise<void>;
  redirectHint?: string;
}

export function LoginForm({
  onSubmit,
  redirectHint = "Demo mode — any credentials will sign you in.",
}: LoginFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      await onSubmit?.({ email, password, rememberMe });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <InputField
        id="admin-email"
        name="email"
        label="Email"
        type="email"
        placeholder="admin@institute.edu"
        defaultValue="admin@institute.edu"
        autoComplete="email"
        required
        disabled={isLoading}
      />

      <InputField
        id="admin-password"
        name="password"
        label="Password"
        type="password"
        placeholder="••••••••"
        defaultValue="password"
        autoComplete="current-password"
        required
        disabled={isLoading}
        labelAction={
          <button
            type="button"
            className="text-xs font-medium text-accent hover:underline"
            tabIndex={-1}
          >
            Forgot password?
          </button>
        }
      />

      <div className="flex items-center gap-2">
        <input
          id="remember-me"
          type="checkbox"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
          disabled={isLoading}
          className={cn(
            "h-4 w-4 rounded border-border text-accent",
            "focus:ring-2 focus:ring-accent focus:ring-offset-2"
          )}
        />
        <label
          htmlFor="remember-me"
          className="cursor-pointer text-sm text-muted-foreground"
        >
          Remember me
        </label>
      </div>

      <Button
        type="submit"
        variant="navy"
        className="h-11 w-full rounded-xl text-sm font-semibold shadow-sm transition-all hover:shadow-md"
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Signing in...
          </>
        ) : (
          "Sign in to Admin Portal"
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground">{redirectHint}</p>

      <p className="text-center text-sm text-muted-foreground">
        Student login?{" "}
        <Link
          href="/login"
          className="font-medium text-accent hover:underline"
        >
          Go to student portal
        </Link>
      </p>
    </form>
  );
}
