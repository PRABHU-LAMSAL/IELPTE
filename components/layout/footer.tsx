"use client";

import Link from "next/link";
import {
  BookOpen,
  GraduationCap,
  Headphones,
  Mail,
  Mic,
  PenLine,
  Twitter,
  Linkedin,
  Youtube,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FadeIn, FadeInItem, FadeInStagger } from "@/components/motion/fade-in";
import { cn } from "@/lib/utils";

const platformLinks = [
  { href: "/", label: "Home" },
  { href: "#categories", label: "Mock Tests" },
  { href: "#experience", label: "About Exam" },
  { href: "#faq", label: "FAQ" },
  { href: "/login", label: "Student Log in" },
  { href: "/admin/login", label: "Admin Portal" },
];

const testLinks = [
  { href: "#categories", label: "Reading", icon: BookOpen },
  { href: "#categories", label: "Listening", icon: Headphones },
  { href: "#categories", label: "Writing", icon: PenLine },
  { href: "#categories", label: "Speaking", icon: Mic },
];

const resourceLinks = [
  { href: "#features", label: "Features" },
  { href: "#process", label: "How It Works" },
  { href: "#benefits", label: "Benefits" },
  { href: "#", label: "Contact Us" },
];

const legalLinks = [
  { href: "#", label: "Privacy Policy" },
  { href: "#", label: "Terms of Service" },
  { href: "#", label: "Cookie Policy" },
];

const socialLinks = [
  { href: "#", label: "Twitter", icon: Twitter },
  { href: "#", label: "LinkedIn", icon: Linkedin },
  { href: "#", label: "YouTube", icon: Youtube },
];

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  return (
    <footer className={cn("relative overflow-hidden bg-navy text-white", className)}>
      {/* Accent top edge */}
      <div className="h-1 bg-gradient-to-r from-accent via-accent-light to-accent" />

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-48 -left-32 h-[28rem] w-[28rem] rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main grid */}
        <div className="py-16 lg:py-20">
          <FadeInStagger className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Brand column */}
            <FadeInItem className="lg:col-span-4">
              <Link href="/" className="group inline-flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent shadow-lg shadow-accent/25 transition-transform duration-300 group-hover:scale-105">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <div>
                  <span className="text-xl font-bold tracking-tight">IELPTE</span>
                  <p className="text-[10px] font-medium uppercase tracking-widest text-white/40">
                    Practice Platform
                  </p>
                </div>
              </Link>

              <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
                Empowering students worldwide with cutting-edge practice platforms
                for IELTS and PTE examinations. Your trusted partner in language
                certification success.
              </p>

              <div className="mt-6 flex items-center gap-2">
                {socialLinks.map(({ href, label, icon: Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/60 transition-all duration-200 hover:border-accent/40 hover:bg-accent/20 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            </FadeInItem>

            {/* Link columns */}
            <FadeInItem className="grid gap-8 sm:grid-cols-3 lg:col-span-5 lg:col-start-6">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white/40">
                  Platform
                </h3>
                <ul className="mt-4 space-y-3">
                  {platformLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/70 transition-colors hover:text-accent-light"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white/40">
                  Test Modules
                </h3>
                <ul className="mt-4 space-y-3">
                  {testLinks.map(({ href, label, icon: Icon }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="group flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-accent-light"
                      >
                        <Icon className="h-3.5 w-3.5 text-accent/60 transition-colors group-hover:text-accent-light" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white/40">
                  Resources
                </h3>
                <ul className="mt-4 space-y-3">
                  {resourceLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/70 transition-colors hover:text-accent-light"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeInItem>
          </FadeInStagger>

          {/* Newsletter CTA */}
          <FadeIn delay={0.15} className="mt-14">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
              <div className="lg:max-w-md">
                <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent-light">
                  <Mail className="h-3.5 w-3.5" />
                  Stay updated
                </div>
                <h3 className="mt-3 text-lg font-semibold tracking-tight">
                  Get exam tips &amp; new mock tests
                </h3>
                <p className="mt-1.5 text-sm text-white/60">
                  Weekly study insights delivered to your inbox. No spam, ever.
                </p>
              </div>

              <form
                className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:min-w-[22rem]"
                onSubmit={(e) => e.preventDefault()}
              >
                <Input
                  type="email"
                  placeholder="you@example.com"
                  className="h-11 border-white/10 bg-white/10 text-white placeholder:text-white/40 focus-visible:ring-accent"
                  aria-label="Email address"
                />
                <Button
                  type="submit"
                  className="h-11 shrink-0 bg-accent shadow-lg shadow-accent/20 hover:bg-accent-dark"
                >
                  Subscribe
                </Button>
              </form>
            </div>
          </FadeIn>
        </div>

        {/* Bottom bar */}
        <FadeIn delay={0.2}>
          <div className="border-t border-white/10 py-8">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-sm text-white/40">
                © {new Date().getFullYear()} IELPTE. Frontend MVP — dummy data only.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                {legalLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-sm text-white/40 transition-colors hover:text-white/70"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
