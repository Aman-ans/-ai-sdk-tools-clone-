import AnimatedSection from '@/components/AnimatedSection';
import { ChooseToolsCTA } from '@/components/ChooseToolsCTA';
import { FeaturesGrid } from '@/components/FeaturesGrid';
import HeroSection from '@/components/HeroSection';
import PageTransition from '@/components/PageTransition';

export default function Home() {
  return (
    <PageTransition>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-surface focus:text-foreground"
      >
        Skip to main content
      </a>
      <main id="main-content" className="flex flex-col gap-24">
        <HeroSection />

        <FeaturesGrid id="features" />

        <AnimatedSection
          id="accessibility"
          className="space-y-6 rounded-3xl border border-border bg-surface p-10"
          delay={120}
        >
          <div className="space-y-3">
            <h2 className="text-foreground">Accessibility first</h2>
            <p className="max-w-2xl text-muted">
              Crafted with WCAG 2.1 AA in mind. Keyboard friendly, semantic, and tuned for reduced motion
              preferences so every interaction feels inclusive and intentional.
            </p>
          </div>
          <ul className="grid gap-3 text-sm text-muted sm:grid-cols-2">
            <li className="rounded-xl border border-border/60 bg-surfaceHighlight/40 p-4">
              Keyboard navigation with visible focus states and logical flow.
            </li>
            <li className="rounded-xl border border-border/60 bg-surfaceHighlight/40 p-4">
              High contrast palette with meticulous typography for readability.
            </li>
            <li className="rounded-xl border border-border/60 bg-surfaceHighlight/40 p-4">
              Semantic HTML structure with aria-labels for assistive technology.
            </li>
            <li className="rounded-xl border border-border/60 bg-surfaceHighlight/40 p-4">
              Motion considerate animations that respect user preferences.
            </li>
          </ul>
        </AnimatedSection>

        <ChooseToolsCTA id="cta" />
      </main>
    </PageTransition>
  );
}
