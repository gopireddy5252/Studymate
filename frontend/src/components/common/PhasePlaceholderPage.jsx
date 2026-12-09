import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Wrench } from 'lucide-react';

export default function PhasePlaceholderPage({ title, phase, description }) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/10 px-3 py-1 text-xs font-bold text-secondary">
          <Wrench className="h-3.5 w-3.5" />
          Scheduled in {phase}
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-primary sm:text-3xl">{title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{description}</p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-light"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
