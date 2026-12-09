import React from 'react';
import { BookOpen, Sparkles, Languages, FileCheck2, BarChart3 } from 'lucide-react';

export default function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      {/* Subtle architectural frame */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
              <BookOpen className="h-4 w-4 text-accent" />
            </div>
            <div>
              <p className="text-xs font-bold text-primary">JNTUH • B.Tech CSE • R22 • Sem 1-1</p>
              <p className="text-[11px] text-muted">Matrices & Calculus (Maths 1A)</p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-success">
            100% Free
          </span>
        </div>

        {/* Multilingual Concept Bridge */}
        <div className="mt-4 rounded-2xl border border-slate-200 bg-surface p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-secondary">
            <span className="inline-flex items-center gap-1.5">
              <Languages className="h-4 w-4" />
              English → తెలుగు Concept Bridge
            </span>
            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
              AI Assisted
            </span>
          </div>
          <p className="mt-2.5 text-xs font-medium text-ink">
            “Cayley-Hamilton theorem states every square matrix satisfies its own characteristic equation.”
          </p>
          <p className="telugu-text mt-2 border-t border-slate-200/80 pt-2 text-xs text-primary">
            “కేలీ-హామిల్టన్ సిద్ధాంతం ప్రకారం ప్రతి చతురస్ర మాతృక తన స్వంత లక్షణ సమీకరణాన్ని తృప్తిపరుస్తుంది.”
          </p>
        </div>

        {/* Past Paper Frequency + Textbook */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
              <BarChart3 className="h-4 w-4 text-secondary" />
              5-Year Exam Trend
            </div>
            <div className="mt-3 space-y-2">
              <div>
                <div className="flex justify-between text-[11px]">
                  <span className="font-medium text-ink">Cayley-Hamilton</span>
                  <span className="font-bold text-secondary">5/5 yrs</span>
                </div>
                <div className="mt-1 h-1.5 w-full rounded-full bg-slate-100">
                  <div className="h-1.5 w-[92%] rounded-full bg-secondary" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px]">
                  <span className="font-medium text-ink">Rank & Echelon</span>
                  <span className="font-bold text-primary">4/5 yrs</span>
                </div>
                <div className="mt-1 h-1.5 w-full rounded-full bg-slate-100">
                  <div className="h-1.5 w-[76%] rounded-full bg-accent" />
                </div>
              </div>
            </div>
            <p className="mt-2 text-[10px] text-muted">Based on demo paper analytics</p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-primary p-3.5 text-white">
            <div className="flex items-center justify-between">
              <FileCheck2 className="h-4 w-4 text-accent" />
              <span className="text-[10px] font-semibold text-slate-300">Syllabus Linked</span>
            </div>
            <div className="mt-2">
              <p className="text-xs font-bold">Open Textbooks & Previous Papers</p>
              <p className="mt-1 text-[11px] text-slate-300">
                Verified sources separated from AI study help.
              </p>
            </div>
            <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-accent">
              <Sparkles className="h-3.5 w-3.5" />
              Practice Ready
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
