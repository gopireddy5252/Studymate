import React from 'react';
import { AlertCircle, Inbox, Loader2, RefreshCw } from 'lucide-react';

export function LoadingState({ message = 'Loading academic resources...' }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-soft">
      <Loader2 className="h-8 w-8 animate-spin text-secondary" />
      <p className="mt-3 text-sm font-medium text-muted">{message}</p>
    </div>
  );
}

export function EmptyState({ title = 'No matching records found', description = 'Try adjusting your filters or search query.', action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-muted">
        <Inbox className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-muted">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong while loading data.', onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50/70 p-8 text-center">
      <AlertCircle className="h-8 w-8 text-red-600" />
      <h3 className="mt-3 text-base font-semibold text-ink">Unable to load data</h3>
      <p className="mt-1 max-w-md text-sm text-red-700">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-light"
        >
          <RefreshCw className="h-4 w-4" />
          Retry
        </button>
      )}
    </div>
  );
}

export function StatusBadge({ variant = 'neutral', children }) {
  const styles = {
    neutral: 'bg-slate-100 text-slate-700 border-slate-200',
    primary: 'bg-primary/10 text-primary border-primary/20',
    secondary: 'bg-secondary/10 text-secondary border-secondary/20',
    success: 'bg-emerald-50 text-success border-emerald-200',
    amber: 'bg-amber-50 text-amber-800 border-amber-200',
    demo: 'bg-amber-50 text-amber-900 border-amber-300',
  };

  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${styles[variant] || styles.neutral}`}>
      {children}
    </span>
  );
}
