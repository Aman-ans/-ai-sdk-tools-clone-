export default function Home() {
  return (
    <main className="flex flex-col gap-12">
      <section className="animate-fade-in space-y-6">
        <h1 className="text-foreground">Next.js 14 + Tailwind CSS</h1>
        <p className="text-muted max-w-2xl">
          A modern foundation built with Next.js 14, TypeScript, and Tailwind
          CSS. This template includes a carefully crafted dark theme, JetBrains
          Mono typography, and accessibility-first focus states.
        </p>
      </section>

      <section className="animate-slide-up space-y-6" style={{ animationDelay: '100ms' }}>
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
      </section>
    </main>
  );
}
