'use client';

import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import type { ComponentType } from 'react';
import { ArrowRight, BookOpen, Download, Github } from 'lucide-react';

interface CTAButton {
  icon: ComponentType<{ className?: string }>;
  label: string;
  href: string;
  variant?: 'primary' | 'secondary';
}

interface ChooseToolsCTAProps {
  id?: string;
}

const ctaButtons: CTAButton[] = [
  {
    icon: Github,
    label: 'View on GitHub',
    href: 'https://github.com',
    variant: 'primary',
  },
  {
    icon: Download,
    label: 'Download template',
    href: '#',
  },
  {
    icon: BookOpen,
    label: 'Read documentation',
    href: '#',
  },
];

export function ChooseToolsCTA({ id }: ChooseToolsCTAProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.2 });

  return (
    <section
      id={id}
      ref={ref}
      className={`relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface via-surface to-surfaceHighlight p-12 text-center transition-all duration-700 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(56,189,248,0.18),transparent)]" aria-hidden="true" />
      <div className="relative space-y-8">
        <div className="space-y-4">
          <h2 className="text-foreground">Choose your toolkit</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted">
            Explore the code, extend the components, or clone the template to accelerate your next launch.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {ctaButtons.map((button, index) => {
            const Icon = button.icon;
            const isPrimary = button.variant === 'primary';

            return (
              <a
                key={button.label}
                href={button.href}
                className={`group relative inline-flex items-center gap-2 rounded-xl px-6 py-3 font-medium transition-all duration-300 ${
                  isPrimary
                    ? 'border-2 border-accent bg-accent text-accent-foreground hover:bg-accent/90 hover:shadow-[0_0_35px_rgba(56,189,248,0.35)]'
                    : 'border-2 border-accent/40 text-accent hover:border-accent hover:bg-accent/10'
                } ${isVisible ? 'animate-stagger-in opacity-100' : 'opacity-0'}`}
                style={{ animationDelay: isVisible ? `${index * 110}ms` : '0ms' }}
              >
                <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                <span>{button.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
