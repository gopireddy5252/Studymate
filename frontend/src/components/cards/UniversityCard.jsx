import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, BookOpenCheck, Info } from 'lucide-react';
import { StatusBadge } from '../common/StateViews';

export default function UniversityCard({ university }) {
  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-secondary/40 hover:shadow-card">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/5 text-primary ring-1 ring-primary/10">
            <Building2 className="h-6 w-6 text-secondary" />
          </div>
          <StatusBadge variant={university.verifiedCoverage ? 'success' : 'neutral'}>
            {university.verifiedCoverage ? 'Verified Coverage' : 'Reference Entry'}
          </StatusBadge>
        </div>

        <div className="mt-4">
          <span className="text-xs font-bold uppercase tracking-wider text-secondary">
            {university.shortName} • {university.state}
          </span>
          <h3 className="mt-1 text-lg font-bold text-primary leading-snug">{university.name}</h3>
          <p className="mt-2 line-clamp-2 text-sm text-muted leading-relaxed">
            {university.description}
          </p>
        </div>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
          <BookOpenCheck className="h-4 w-4 text-success" />
          {university.courseCount > 0 ? (
            <span>{university.courseCount} mapped programs</span>
          ) : (
            <span className="flex items-center gap-1 text-muted">
              <Info className="h-3.5 w-3.5" /> Programs pending
            </span>
          )}
        </div>

        <Link
          to={`/universities?code=${encodeURIComponent(university.code)}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-secondary transition group-hover:gap-2"
        >
          Explore
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
