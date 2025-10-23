'use client';

import { useEffect, useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import DemoPanel from './DemoPanel';

type PackageManager = 'npm' | 'yarn' | 'pnpm' | 'bun';

type PackageManagerOption = {
  id: PackageManager;
  name: string;
  command: string;
};

const packageManagers: PackageManagerOption[] = [
  { id: 'npm', name: 'npm', command: 'npm install nebula-interface' },
  { id: 'yarn', name: 'yarn', command: 'yarn add nebula-interface' },
  { id: 'pnpm', name: 'pnpm', command: 'pnpm add nebula-interface' },
  { id: 'bun', name: 'bun', command: 'bun add nebula-interface' },
];

const trustedBy = [
  { name: 'Cosmic Labs', alt: 'Cosmic Labs logo' },
  { name: 'OrbitOps', alt: 'OrbitOps logo' },
  { name: 'Lumen', alt: 'Lumen logo' },
  { name: 'Hyperlane', alt: 'Hyperlane logo' },
  { name: 'Astera', alt: 'Astera logo' },
];

export default function HeroSection() {
  const [selectedManager, setSelectedManager] = useState<PackageManager>('npm');
  const [hasCopied, setHasCopied] = useState(false);

  const currentCommand = useMemo(() => {
    return (
      packageManagers.find((manager) => manager.id === selectedManager)?.command ??
      packageManagers[0].command
    );
  }, [selectedManager]);

  useEffect(() => {
    if (!hasCopied) return;
    const timer = window.setTimeout(() => setHasCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [hasCopied]);

  const handleCopy = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }

    try {
      await navigator.clipboard.writeText(currentCommand);
      setHasCopied(true);
    } catch (error) {
      console.error('Failed to copy install command', error);
    }
  };

  return (
    <section
      id="overview"
      className="grid gap-12 lg:grid-cols-[minmax(0,1fr),minmax(0,0.95fr)] lg:items-start"
      aria-labelledby="hero-heading"
    >
      <div className="space-y-10">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
            Shipping now
          </span>
          <div className="space-y-4">
            <h1 id="hero-heading" className="text-foreground text-balance">
              Build faster with an immersive developer interface
            </h1>
            <p className="text-muted max-w-2xl">
              Nebula Interface brings together animated demos, accessible interactions, and a
              cohesive dark theme so teams can launch documentation-driven landing experiences in
              days, not weeks.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border bg-surface shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
            <div className="flex border-b border-border/70 text-sm font-medium text-muted">
              {packageManagers.map((manager) => (
                <button
                  key={manager.id}
                  type="button"
                  onClick={() => setSelectedManager(manager.id)}
                  className={`flex-1 px-4 py-3 transition-colors focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                    selectedManager === manager.id
                      ? 'bg-surfaceHighlight text-foreground'
                      : 'hover:text-foreground'
                  }`}
                  role="tab"
                  aria-selected={selectedManager === manager.id}
                  aria-controls={`install-panel-${manager.id}`}
                  id={`install-tab-${manager.id}`}
                >
                  {manager.name}
                </button>
              ))}
            </div>
            <div
              className="flex items-center justify-between gap-4 px-5 py-4 font-mono text-sm text-accent"
              role="tabpanel"
              id={`install-panel-${selectedManager}`}
              aria-labelledby={`install-tab-${selectedManager}`}
            >
              <code className="flex-1 overflow-hidden text-ellipsis whitespace-nowrap">{currentCommand}</code>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-md border border-accent/40 bg-accent/10 px-3 py-2 text-xs font-medium uppercase tracking-widest text-accent transition hover:border-accent hover:bg-accent/20 focus-visible:border-accent focus-visible:bg-accent/20"
                aria-live="polite"
                aria-label={hasCopied ? 'Command copied to clipboard' : 'Copy install command to clipboard'}
              >
                {hasCopied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                <span className="hidden sm:inline">{hasCopied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
          <span className="sr-only" role="status" aria-live="polite">
            {hasCopied ? 'Command copied to clipboard' : ''}
          </span>
        </div>

        <div className="space-y-4" aria-labelledby="trusted-by-heading">
          <p
            id="trusted-by-heading"
            className="text-xs font-semibold uppercase tracking-[0.4em] text-muted/80"
          >
            Trusted by
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {trustedBy.map((logo) => (
              <div
                key={logo.name}
                className="group flex h-14 items-center justify-center rounded-xl border border-border bg-surfaceHighlight/40 text-xs font-semibold text-muted transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:text-foreground"
                role="img"
                aria-label={logo.alt}
              >
                <span className="tracking-wider">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div id="demo" className="animate-fade-in rounded-2xl bg-surfaceHighlight/40 p-0 shadow-[0_24px_80px_rgba(8,12,18,0.65)] lg:sticky lg:top-24">
        <DemoPanel />
      </div>
    </section>
  );
}
