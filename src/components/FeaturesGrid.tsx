'use client';

import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import type { ComponentType } from 'react';
import { Code, Layers, Rocket, Shield, Sparkles, Zap } from 'lucide-react';

interface Feature {
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

interface FeaturesGridProps {
  id?: string;
}

const features: Feature[] = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description:
      'Optimized rendering with server components, streaming, and automatic code splitting for blazing performance.',
  },
  {
    icon: Shield,
    title: 'Type Safe',
    description:
      'Full TypeScript support and robust linting pipelines keep entire teams productive and aligned.',
  },
  {
    icon: Layers,
    title: 'Composable UI',
    description:
      'Modular architecture with reusable sections that scale effortlessly as your experience grows.',
  },
  {
    icon: Code,
    title: 'Developer Experience',
    description:
      'Hot refresh, intuitive APIs, and detailed documentation enable fast iteration without friction.',
  },
  {
    icon: Rocket,
    title: 'Production Ready',
    description:
      'Best practices baked in—image optimization, metadata, fonts, and analytics configured out of the box.',
  },
  {
    icon: Sparkles,
    title: 'Modern Tooling',
    description:
      'Latest web standards with ESNext support, Tailwind CSS, and composable animation primitives.',
  },
];

export function FeaturesGrid({ id }: FeaturesGridProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.15 });

  return (
    <section ref={ref} id={id} className="space-y-8">
      <div className="space-y-4 text-center">
        <h2 className="text-foreground">Powerful building blocks</h2>
        <p className="mx-auto max-w-2xl text-muted">
          Everything you need to craft immersive documentation and marketing experiences with confidence and speed.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.title}
              className={`group relative rounded-2xl border border-border bg-surface p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-[0_20px_50px_rgba(56,189,248,0.25)] ${
                isVisible ? 'animate-stagger-in' : 'opacity-0'
              }`}
              style={{ animationDelay: isVisible ? `${index * 90}ms` : '0ms' }}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative space-y-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent transition-all duration-500 group-hover:bg-accent/30 group-hover:text-accent-foreground group-hover:shadow-[0_12px_30px_rgba(56,189,248,0.35)]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-accent-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
