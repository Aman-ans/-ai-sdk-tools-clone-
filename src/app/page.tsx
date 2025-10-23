import AnimatedSection from '@/components/AnimatedSection';

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-surface focus:text-foreground"
      >
        Skip to main content
      </a>
      <main id="main-content" className="flex flex-col gap-12">
        <section className="animate-fade-in space-y-6">
          <h1 className="text-foreground">Next.js 14 + Tailwind CSS</h1>
          <p className="text-muted max-w-2xl">
            A modern foundation built with Next.js 14, TypeScript, and Tailwind
            CSS. This template includes a carefully crafted dark theme, JetBrains
            Mono typography, and accessibility-first focus states.
          </p>
        </section>

        <AnimatedSection className="space-y-6" delay={100}>
          <h2 className="text-foreground">Features</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border border-border bg-surface p-6 transition-colors hover:bg-surfaceHighlight">
              <h3 className="mb-2 text-lg">Dark Theme</h3>
              <p className="text-sm text-muted">
                Carefully selected color palette optimized for readability and
                modern aesthetics
              </p>
            </div>
            <div className="rounded-lg border border-border bg-surface p-6 transition-colors hover:bg-surfaceHighlight">
              <h3 className="mb-2 text-lg">Custom Spacing</h3>
              <p className="text-sm text-muted">
                Extended Tailwind spacing scale for precise layout control
              </p>
            </div>
            <div className="rounded-lg border border-border bg-surface p-6 transition-colors hover:bg-surfaceHighlight">
              <h3 className="mb-2 text-lg">Animations</h3>
              <p className="text-sm text-muted">
                Smooth, purposeful animations with reduced motion support
              </p>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="space-y-6" delay={200}>
          <h2 className="text-foreground">Accessibility First</h2>
          <div className="space-y-4 max-w-2xl">
            <p className="text-muted">
              Built with WCAG 2.1 Level AA compliance in mind, featuring proper
              focus indicators, semantic HTML, keyboard navigation support, and
              reduced motion preferences.
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted text-sm">
              <li>Keyboard navigation with visible focus outlines</li>
              <li>High contrast ratios for text readability</li>
              <li>Semantic HTML structure for screen readers</li>
              <li>Respects prefers-reduced-motion settings</li>
            </ul>
          </div>
        </AnimatedSection>
      </main>
    </>
  );
}
