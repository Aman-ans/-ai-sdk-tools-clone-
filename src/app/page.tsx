import { FeaturesGrid } from '@/components/FeaturesGrid';
import { ChooseToolsCTA } from '@/components/ChooseToolsCTA';

export default function Home() {
  return (
    <main className="flex flex-col gap-24">
      <section className="animate-fade-in space-y-6">
        <h1 className="text-foreground">Next.js 14 + Tailwind CSS</h1>
        <p className="text-muted max-w-2xl">
          A modern foundation built with Next.js 14, TypeScript, and Tailwind
          CSS. This template includes a carefully crafted dark theme, JetBrains
          Mono typography, and accessibility-first focus states.
        </p>
      </section>

      <FeaturesGrid />

      <ChooseToolsCTA />
    </main>
  );
}
