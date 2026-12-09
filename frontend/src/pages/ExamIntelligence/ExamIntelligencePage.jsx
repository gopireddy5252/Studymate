import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BarChart3, AlertTriangle, CheckCircle2, FileText } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { analyticsService } from '../../services/analyticsService';
import { EmptyState, ErrorState, LoadingState, StatusBadge } from '../../components/common/StateViews';

const SUBJECT_OPTIONS = [
  { id: 1, label: 'Matrices & Calculus (Maths 1A — Sem 1-1)' },
  { id: 2, label: 'Data Structures (Sem 2-1)' },
  { id: 3, label: 'Operating Systems (Sem 2-2)' },
  { id: 4, label: 'Database Management Systems (Sem 2-2)' },
];

export default function ExamIntelligencePage() {
  const [searchParams] = useSearchParams();
  const [subjectId, setSubjectId] = useState(Number(searchParams.get('subjectId')) || 1);
  const [universityId, setUniversityId] = useState('1');
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadAnalytics = async (subId, uniId) => {
    setLoading(true);
    setError('');
    try {
      const data = await analyticsService.getExamProbability(subId, uniId || null);
      setReport(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics(subjectId, universityId);
  }, [subjectId, universityId]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-secondary">
          <BarChart3 className="h-4 w-4" />
          Historical Frequency & Topic Probability
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-primary">AI Exam Intelligence</h1>
        <p className="mt-1.5 max-w-3xl text-sm text-muted">
          Analyse multi-year question papers to spot high-frequency topics, marks weightage, and repeated question models for smarter revision.
        </p>
      </div>

      {/* Controls */}
      <div className="mt-6 grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-primary">Subject</label>
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(Number(e.target.value))}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-surface px-3 py-2.5 text-sm font-medium"
          >
            {SUBJECT_OPTIONS.map((s) => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-primary">University Scope</label>
          <select
            value={universityId}
            onChange={(e) => setUniversityId(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-surface px-3 py-2.5 text-sm font-medium"
          >
            <option value="1">JNTUH</option>
            <option value="">All Universities Combined</option>
            <option value="2">JNTUA</option>
            <option value="3">Osmania University</option>
            <option value="4">GITAM University</option>
          </select>
        </div>
      </div>

      <div className="mt-8">
        {loading ? (
          <LoadingState message="Calculating topic probabilities from indexed papers..." />
        ) : error ? (
          <ErrorState message={error} onRetry={() => loadAnalytics(subjectId, universityId)} />
        ) : !report || report.papersAnalysed === 0 ? (
          <EmptyState
            title="No indexed question papers for this selection"
            description={report?.disclaimer || 'Try selecting Matrices & Calculus (Maths 1A) for JNTUH to see the 5-year demo analysis.'}
          />
        ) : (
          <div className="space-y-6">
            {/* Disclaimer */}
            <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <div>
                <p className="font-bold">Transparent Statistical Analysis (No Fabricated Guarantees)</p>
                <p className="mt-0.5">{report.disclaimer}</p>
              </div>
            </div>

            {/* Summary KPIs */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
                <p className="text-xs font-semibold text-muted">Papers Analysed</p>
                <p className="mt-1 text-3xl font-extrabold text-primary">{report.papersAnalysed}</p>
                <p className="mt-1 text-xs text-muted">{report.subjectCode} • {report.subjectName}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
                <p className="text-xs font-semibold text-muted">Mapped Questions</p>
                <p className="mt-1 text-3xl font-extrabold text-secondary">{report.questionsMapped}</p>
                <p className="mt-1 text-xs text-muted">Linked to syllabus topics</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
                <p className="text-xs font-semibold text-muted">Dataset Status</p>
                <div className="mt-2">
                  <StatusBadge variant={report.includesSampleDemoData ? 'demo' : 'success'}>
                    {report.includesSampleDemoData ? 'Includes Demo Sample Papers' : 'Verified Papers Only'}
                  </StatusBadge>
                </div>
              </div>
            </div>

            {/* Bar Chart */}
            {report.topicProbabilities?.length > 0 && (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
                <h2 className="text-base font-bold text-primary">
                  Topic Appearance Probability (%) Across {report.papersAnalysed} Paper(s)
                </h2>
                <div className="mt-4 h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={report.topicProbabilities.map((t) => ({
                        name: t.topicTitle.length > 26 ? `${t.topicTitle.slice(0, 26)}…` : t.topicTitle,
                        probability: t.probabilityPercent,
                        marks: t.totalMarksObserved,
                      }))}
                      margin={{ top: 10, right: 20, left: 0, bottom: 30 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} angle={-12} textAnchor="end" height={60} />
                      <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="probability" name="Appearance Probability (%)" fill="#356AE6" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Topic Breakdown & Model Questions */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-primary">Topic-Wise Priority & Sample Model Questions</h2>
              {report.topicProbabilities.map((item) => (
                <div key={item.topicId} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                        Unit {item.unitNumber}: {item.unitTitle}
                      </span>
                      <h3 className="mt-0.5 text-base font-bold text-ink">{item.topicTitle}</h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge
                        variant={
                          item.revisionPriority === 'HIGH'
                            ? 'success'
                            : item.revisionPriority === 'MEDIUM'
                              ? 'amber'
                              : 'neutral'
                        }
                      >
                        {item.revisionPriority} PRIORITY
                      </StatusBadge>
                      <span className="rounded-xl bg-primary px-3 py-1 text-xs font-extrabold text-white">
                        {item.probabilityPercent}% ({item.papersAppearedCount}/{item.totalPapersAnalysed} papers)
                      </span>
                    </div>
                  </div>

                  <p className="mt-2 text-xs text-muted">
                    Total observed marks: <strong className="text-ink">{item.totalMarksObserved}</strong> • Years appeared:{' '}
                    <strong className="text-ink">{item.yearsAppeared.join(', ')}</strong>
                  </p>

                  {item.sampleModelQuestions?.length > 0 && (
                    <div className="mt-3 rounded-xl bg-surface p-3.5">
                      <p className="text-xs font-bold text-primary">Observed Model Questions:</p>
                      <ul className="mt-2 space-y-1.5 text-xs text-ink">
                        {item.sampleModelQuestions.map((q, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-secondary" />
                            <span>{q}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Source Citations */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
              <h3 className="text-sm font-bold text-primary">Source Papers Supporting This Analysis</h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {report.sourcePapers.map((sp) => (
                  <li key={sp.paperId} className="flex items-center justify-between rounded-xl bg-surface px-3 py-2 text-xs">
                    <span className="flex items-center gap-2 font-medium text-ink truncate">
                      <FileText className="h-3.5 w-3.5 text-secondary shrink-0" />
                      {sp.examinationName}
                    </span>
                    <StatusBadge variant={sp.sampleDemo ? 'demo' : 'success'}>
                      {sp.examYear} {sp.sampleDemo ? 'Demo' : 'Verified'}
                    </StatusBadge>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
