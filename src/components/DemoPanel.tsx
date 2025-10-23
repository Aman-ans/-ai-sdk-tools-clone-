'use client';

import { useState, useEffect } from 'react';
import StatusIndicator from './StatusIndicator';
import CollapsiblePanel from './CollapsiblePanel';

type StepStatus = 'idle' | 'running' | 'success' | 'error';

interface Step {
  id: string;
  label: string;
  status: StepStatus;
  details?: string[];
}

export default function DemoPanel() {
  const [steps, setSteps] = useState<Step[]>([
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
      details: [
        'Container registry: authenticated',
        'Images: pulled',
        'Services: 3/3 started',
      ],
    },
    {
      id: 'complete',
      label: 'System ready',
      status: 'idle',
    },
  ]);

  const [currentStepIndex, setCurrentStepIndex] = useState(-1);

  const updateStepStatus = (index: number, status: StepStatus) => {
    setSteps((prevSteps) =>
      prevSteps.map((step, i) => (i === index ? { ...step, status } : step))
    );
  };

  useEffect(() => {
    if (currentStepIndex >= steps.length) return;

    const timer = setTimeout(
      () => {
        if (currentStepIndex === -1) {
          setCurrentStepIndex(0);
          updateStepStatus(0, 'running');
        } else {
          updateStepStatus(currentStepIndex, 'success');

          const nextIndex = currentStepIndex + 1;
          if (nextIndex < steps.length) {
            setTimeout(() => {
              setCurrentStepIndex(nextIndex);
              updateStepStatus(nextIndex, 'running');
            }, 300);
          }
        }
      },
      currentStepIndex === -1 ? 500 : 1200
    );

    return () => clearTimeout(timer);
  }, [currentStepIndex, steps.length]);

  return (
    <div className="rounded-lg border border-border bg-surface p-6 shadow-xl">
      <div className="mb-4 flex items-center gap-2 border-b border-border pb-4">
        <div className="flex gap-1.5">
          <div className="h-3 w-3 rounded-full bg-red-500/50 transition-colors hover:bg-red-500/80" />
          <div className="h-3 w-3 rounded-full bg-yellow-500/50 transition-colors hover:bg-yellow-500/80" />
          <div className="h-3 w-3 rounded-full bg-emerald-500/50 transition-colors hover:bg-emerald-500/80" />
        </div>
        <span className="ml-2 text-xs text-muted">system-monitor.log</span>
      </div>

      <div className="space-y-4 font-mono text-sm">
        {steps.map((step, index) => {
          if (index > currentStepIndex + 1) return null;

          return (
            <div key={step.id}>
              <StatusIndicator status={step.status} delay={index * 100}>
                <span className="text-foreground">{step.label}</span>
              </StatusIndicator>

              {step.details && step.status === 'success' && (
                <div className="mt-2 ml-5">
                  <CollapsiblePanel
                    title="Details"
                    defaultOpen={false}
                    delay={200}
                  >
                    {step.details.map((detail, i) => (
                      <div key={i} className="text-xs text-muted">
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
          style={{ animationDelay: '400ms' }}
        >
          <div className="flex items-center justify-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>All systems operational</span>
          </div>
        </div>
      )}
    </div>
  );
}
