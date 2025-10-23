'use client';

import { useEffect, useState } from 'react';
import CollapsiblePanel from './CollapsiblePanel';
import StatusIndicator from './StatusIndicator';

type StepStatus = 'idle' | 'running' | 'success' | 'error';

interface Step {
  id: string;
  label: string;
  status: StepStatus;
  details?: string[];
}

const initialSteps: Step[] = [
  {
    id: 'init',
    label: 'Initializing system...',
    status: 'idle',
  },
  {
    id: 'config',
    label: 'Loading configuration',
    status: 'idle',
    details: ['Environment: production', 'Region: us-east-1', 'Version: 2.4.1'],
  },
  {
    id: 'health',
    label: 'Running health checks',
    status: 'idle',
    details: ['Database: connected', 'Cache: ready', 'API: responding'],
  },
  {
    id: 'deploy',
    label: 'Deploying services',
    status: 'idle',
    details: ['Container registry: authenticated', 'Images: pulled', 'Services: 3/3 started'],
  },
  {
    id: 'complete',
    label: 'System ready',
    status: 'idle',
  },
];

export default function DemoPanel() {
  const [steps, setSteps] = useState<Step[]>(initialSteps);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);

  useEffect(() => {
    if (currentStepIndex >= steps.length) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (currentStepIndex === -1) {
        setCurrentStepIndex(0);
        setSteps((prev) =>
          prev.map((step, index) => (index === 0 ? { ...step, status: 'running' } : step))
        );
        return;
      }

      setSteps((prev) =>
        prev.map((step, index) =>
          index === currentStepIndex ? { ...step, status: 'success' } : step
        )
      );

      const nextIndex = currentStepIndex + 1;

      if (nextIndex < steps.length) {
        window.setTimeout(() => {
          setCurrentStepIndex(nextIndex);
          setSteps((prev) =>
            prev.map((step, index) =>
              index === nextIndex ? { ...step, status: 'running' } : step
            )
          );
        }, 320);
      } else {
        setCurrentStepIndex(nextIndex);
      }
    }, currentStepIndex === -1 ? 480 : 1300);

    return () => window.clearTimeout(timer);
  }, [currentStepIndex, steps.length]);

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-[0_12px_48px_rgba(5,9,16,0.65)]">
      <div className="mb-4 flex items-center gap-2 border-b border-border pb-4">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-red-500/50 transition-colors" />
          <span className="h-3 w-3 rounded-full bg-yellow-500/50 transition-colors" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/50 transition-colors" />
        </div>
        <span className="ml-2 text-xs text-muted">system-monitor.log</span>
      </div>

      <div className="space-y-4 font-mono text-sm">
        {steps.map((step, index) => {
          if (index > currentStepIndex + 1) {
            return null;
          }

          return (
            <div key={step.id}>
              <StatusIndicator status={step.status} delay={index * 140}>
                <span className="text-foreground">{step.label}</span>
              </StatusIndicator>

              {step.details && step.status === 'success' && (
                <div className="mt-2 ml-5">
                  <CollapsiblePanel title="Details" delay={240}>
                    {step.details.map((detail) => (
                      <div key={detail} className="text-xs text-muted">
                        <span className="text-accent/70">→</span> {detail}
                      </div>
                    ))}
                  </CollapsiblePanel>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {currentStepIndex >= steps.length - 1 && (
        <div
          className="animate-fade-in mt-6 border-t border-border pt-4 text-center text-xs text-muted"
          style={{ animationDelay: '420ms' }}
        >
          <div className="flex items-center justify-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>All systems operational</span>
          </div>
        </div>
      )}
    </div>
  );
}
