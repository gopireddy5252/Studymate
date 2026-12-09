import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, BookOpen, Globe, BarChart3, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft sm:p-10">
        <span className="text-xs font-bold uppercase tracking-wider text-secondary">About StudyMate</span>
        <h1 className="mt-2 text-3xl font-extrabold text-primary">
          Every Subject. Every Book. Every Language. One Learning Platform.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          StudyMate is built for Indian university students—starting with JNTUH, JNTUA, Osmania University, and GITAM University—so every student can navigate their syllabus cleanly, discover textbooks ethically, study previous exam papers, and understand concepts in Telugu, English, Hindi, or Tamil completely free.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-surface p-5">
            <ShieldCheck className="h-6 w-6 text-success" />
            <h2 className="mt-3 text-base font-bold text-primary">Free & Transparent Forever</h2>
            <p className="mt-1.5 text-sm text-muted">
              No subscriptions, no paywalls, no paid AI credits, and no selling student personal information.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-surface p-5">
            <BookOpen className="h-6 w-6 text-secondary" />
            <h2 className="mt-3 text-base font-bold text-primary">Respects Copyright & Sources</h2>
            <p className="mt-1.5 text-sm text-muted">
              Direct downloads are enabled strictly for open-access or institutionally authorised material. Commercial textbooks link to verified metadata and authorised sellers/libraries.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-surface p-5">
            <BarChart3 className="h-6 w-6 text-secondary" />
            <h2 className="mt-3 text-base font-bold text-primary">Evidence-Backed Exam Intelligence</h2>
            <p className="mt-1.5 text-sm text-muted">
              Topic frequencies and probability indicators are computed directly from indexed question papers and cite the exact papers analysed—never fabricated guarantees.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-surface p-5">
            <Globe className="h-6 w-6 text-accent" />
            <h2 className="mt-3 text-base font-bold text-primary">Multilingual Understanding</h2>
            <p className="mt-1.5 text-sm text-muted">
              Side-by-side English and regional language explanations help students grasp core concepts without language barriers.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <Link
            to="/universities"
            className="inline-flex items-center gap-2 rounded-xl bg-secondary px-5 py-3 text-sm font-semibold text-white hover:bg-secondary-dark"
          >
            Explore Universities
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
