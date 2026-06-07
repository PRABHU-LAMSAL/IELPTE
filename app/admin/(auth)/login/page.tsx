"use client";

import { useRouter } from "next/navigation";
import { GraduationCap } from "lucide-react";
import { AuthCard } from "@/components/auth/auth-card";
import { BrandingPanel } from "@/components/auth/branding-panel";
import { LoginForm } from "@/components/auth/login-form";
import { adminBranding, adminPortalMeta } from "@/data/admin/branding";
import { AuthBrandMotion, AuthPageMotion } from "@/components/auth/auth-page-motion";

export default function AdminLoginPage() {
  const router = useRouter();

  const handleLogin = async () => {
    await new Promise((resolve) => setTimeout(resolve, 900));
    router.push("/admin/dashboard");
  };

  return (
    <div className="flex min-h-screen">
      <AuthBrandMotion>
        <BrandingPanel
          headline={adminBranding.headline}
          subtext={adminBranding.subtext}
          features={adminBranding.features}
          className="flex flex-1 flex-col"
        />
      </AuthBrandMotion>

      <div className="flex flex-1 flex-col items-center justify-center bg-surface p-6 sm:p-10">
        <AuthPageMotion>
        <div className="mb-8 flex items-center gap-2.5 lg:hidden">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <div>
            <span className="text-lg font-bold text-navy">IELPTE</span>
            <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              Admin Console
            </p>
          </div>
        </div>

        <div className="w-full max-w-md">
          <AuthCard
            title={adminPortalMeta.title}
            subtitle={adminPortalMeta.subtitle}
            footer={
              <p className="text-center text-xs text-muted-foreground">
                {adminPortalMeta.copyright}
              </p>
            }
          >
            <LoginForm onSubmit={handleLogin} />
          </AuthCard>
        </div>
        </AuthPageMotion>
      </div>
    </div>
  );
}
