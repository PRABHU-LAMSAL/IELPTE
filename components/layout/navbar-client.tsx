"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, GraduationCap, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#overview", label: "Practice Test" },
  { href: "#categories", label: "Mock Tests" },
  { href: "#experience", label: "About Exam" },
  { href: "#features", label: "Features" },
  { href: "#process", label: "How It Works" },
  { href: "#faq", label: "FAQ" },
  { href: "/admin/login", label: "Admin" },
];

const productLinks = [
  {
    label: "IELTS",
    description: "Academic & General Training — university, work & migration.",
    href: "#categories",
  },
  {
    label: "PTE Academic",
    description: "Computer-delivered English test for study and visa applications.",
    href: "#categories",
  },
];

export function NavbarClient() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          scrolled
            ? "border-border/80 bg-white/95 shadow-soft backdrop-blur-md"
            : "border-transparent bg-white/90 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex shrink-0 items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy transition-transform group-hover:scale-105">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-navy transition-colors group-hover:text-accent">
              IELPTE
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex xl:gap-2">
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button
                type="button"
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
              >
                Products
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform",
                    productsOpen && "rotate-180"
                  )}
                />
              </button>
              <AnimatePresence>
                {productsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full z-50 mt-1 w-80 rounded-2xl border border-border/80 bg-white p-2 shadow-card"
                  >
                    {productLinks.map((product) => (
                      <Link
                        key={product.label}
                        href={product.href}
                        className="block rounded-xl p-3 transition-colors hover:bg-surface"
                        onClick={() => setProductsOpen(false)}
                      >
                        <p className="font-semibold text-navy">{product.label}</p>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {product.description}
                        </p>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              variant="ghost"
              asChild
              className="hidden sm:inline-flex"
            >
              <Link href="/login">Log in</Link>
            </Button>
            <Button variant="navy" asChild className="group hidden sm:inline-flex">
              <Link href="/login">
                Start Free Trial
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-navy/20 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="fixed right-0 top-0 z-50 flex h-full w-[min(100%,20rem)] flex-col border-l bg-white p-6 shadow-2xl lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-navy">Menu</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Products
            </p>
            {productLinks.map((p) => (
              <Link
                key={p.label}
                href={p.href}
                className="mt-2 block rounded-lg py-2 text-sm font-medium"
                onClick={() => setMobileOpen(false)}
              >
                {p.label}
              </Link>
            ))}

            <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Navigate
            </p>
            <div className="mt-2 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg py-2.5 text-sm font-medium text-muted-foreground hover:text-navy"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-auto flex flex-col gap-2 pt-8">
              <Button variant="outline" asChild>
                <Link href="/login" onClick={() => setMobileOpen(false)}>
                  Log in
                </Link>
              </Button>
              <Button variant="navy" asChild>
                <Link href="/login" onClick={() => setMobileOpen(false)}>
                  Start Free Trial
                </Link>
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
