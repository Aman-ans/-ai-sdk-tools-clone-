'use client';

interface StatusIndicatorProps {
  status: 'idle' | 'running' | 'success' | 'error';
  children: React.ReactNode;
  delay?: number;
}

const STATUS_STYLES: Record<StatusIndicatorProps['status'], { color: string; label: string }> = {
  idle: { color: 'bg-muted/30', label: 'Idle' },
  running: { color: 'bg-accent animate-pulse', label: 'Running' },
  success: { color: 'bg-emerald-500', label: 'Success' },
  error: { color: 'bg-red-500', label: 'Error' },
};

export default function StatusIndicator({ status, children, delay = 0 }: StatusIndicatorProps) {
  const config = STATUS_STYLES[status];

  return (
    <div className="animate-fade-in flex items-start gap-3" style={{ animationDelay: `${delay}ms` }}>
      <span
        className={`mt-2 inline-block h-2 w-2 rounded-full ${config.color}`}
        aria-label={config.label}
        role="status"
      />
      <div className="flex-1 text-sm text-muted">{children}</div>
    </div>
  );
}
