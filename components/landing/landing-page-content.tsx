"use client";

import { Footer } from "@/components/layout/footer";
import { NavbarClient } from "@/components/layout/navbar-client";
import { BenefitsSection } from "@/components/landing/benefits-section";
import { CtaSection } from "@/components/landing/cta-section";
import { ExamExperienceSection } from "@/components/landing/exam-experience-section";
import { FaqSection } from "@/components/landing/faq-section";
import { FeaturesNumberedSection } from "@/components/landing/features-numbered-section";
import { HeroSection } from "@/components/landing/hero-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { MockTestsSection } from "@/components/landing/mock-tests-section";
import { OverviewSection } from "@/components/landing/overview-section";
import { WhyChooseSection } from "@/components/landing/why-choose-section";

export function LandingPageContent() {
  return (
    <div className="min-h-screen bg-surface">
      <NavbarClient />
      <HeroSection />
      <OverviewSection />
      <ExamExperienceSection />
      <FeaturesNumberedSection />
      <HowItWorksSection />
      <WhyChooseSection />
      <BenefitsSection />
      <MockTestsSection />
      <FaqSection />
      <CtaSection />
      <Footer />
    </div>
  );
}
