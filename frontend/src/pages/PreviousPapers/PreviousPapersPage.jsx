import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  BarChart3,
  Eye,
  FileText,
  Lock,
  Search,
  Upload,
  X,
  CheckCircle2,
} from 'lucide-react';
import { paperService } from '../../services/paperService';
import { catalogService } from '../../services/catalogService';
import { useAuth } from '../../context/AuthContext';
import { EmptyState, ErrorState, LoadingState, StatusBadge } from '../../components/common/StateViews';

export default function PreviousPapersPage() {
  const [searchParams] = useSearchParams();
  const { isAuthenticated } = useAuth();

  const [papers, setPapers] = useState([]);
  const [universities, setUniversities] = useState([]);
  const [filters, setFilters] = useState({
    universityCode: '',
    year: '',
    examType: '',
    query: searchParams.get('query') || '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [activePaper, setActivePaper] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const [showContribute, setShowContribute] = useState(false);
  const [contribForm, setContribForm] = useState({
    universityId: '1',
    subjectId: '1',
    regulationCode: 'R22',
    examYear: '2024',
    examType: 'REGULAR',
    file: null,
  });
  const [contribMsg, setContribMsg] = useState('');
  const [contribError, setContribError] = useState('');

  const loadPapers = async (nextFilters = filters) => {
    setLoading(true);
    setError('');
    try {
      const clean = {};
      if (nextFilters.universityCode) clean.universityCode = nextFilters.universityCode;
      if (nextFilters.year) clean.year = nextFilters.year;
      if (nextFilters.examType) clean.examType = nextFilters.examType;
      if (nextFilters.query) clean.query = nextFilters.query;
      const list = await paperService.listPapers(clean);
      setPapers(list || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    catalogService.getUniversities().then((u) => setUniversities(u || [])).catch(() => {});
    loadPapers();

    const initialPaperId = searchParams.get('paperId');
    if (initialPaperId) {
      openPaperModal(initialPaperId);
    }
  }, []);

  const openPaperModal = async (paperId) => {
    setDetailLoading(true);
    try {
      const detail = await paperService.getPaperDetail(paperId);
      setActivePaper(detail);
    } catch {
      setActivePaper(null);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleContributionSubmit = async (e) => {
    e.preventDefault();
    setContribError('');
    setContribMsg('');
    if (!contribForm.file) {
      setContribError('Please attach a PDF or image file.');
      return;
    }
    const fd = new FormData();
    fd.append('universityId', contribForm.universityId);
    fd.append('subjectId', contribForm.subjectId);
    fd.append('regulationCode', contribForm.regulationCode);
    fd.append('examYear', contribForm.examYear);
    fd.append('examType', contribForm.examType);
    fd.append('file', contribForm.file);

    try {
      const res = await paperService.contributePaper(fd);
      setContribMsg(`Uploaded "${res.originalFilename}" — status: ${res.reviewStatus} (awaiting admin verification).`);
      setContribForm((prev) => ({ ...prev, file: null }));
    } catch (err) {
      setContribError(err.message);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">
            <AlertTriangle className="h-3.5 w-3.5" />
            Demo Sample Question Papers Clearly Labeled
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-primary">Previous Question Papers</h1>
          <p className="mt-1 text-sm text-muted">
            Inspect year-wise examination papers across JNTUH, JNTUA, Osmania University, and GITAM, preview questions in-app, and jump straight to 5-year topic probability analytics.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowContribute((v) => !v)}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white hover:bg-primary-light"
        >
          <Upload className="h-4 w-4 text-accent" />
          Contribute a Paper
        </button>
      </div>

      {/* Contribution Drawer */}
      {showContribute && (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-primary">Contribute a Question Paper (Admin Moderated)</h2>
            <button type="button" onClick={() => setShowContribute(false)} className="text-muted hover:text-ink">
              <X className="h-5 w-5" />
            </button>
          </div>
          {!isAuthenticated ? (
            <p className="mt-3 text-sm text-muted">
              Please{' '}
              <Link to="/login" className="font-semibold text-secondary hover:underline">
                login
              </Link>{' '}
              or{' '}
              <Link to="/register" className="font-semibold text-secondary hover:underline">
                create a free student account
              </Link>{' '}
              to submit a paper. Your email and contact details are never exposed publicly.
            </p>
          ) : (
            <form onSubmit={handleContributionSubmit} className="mt-4 space-y-4">
              {contribError && <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">{contribError}</p>}
              {contribMsg && (
                <p className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-success">
                  <CheckCircle2 className="h-4 w-4" />
                  {contribMsg}
                </p>
              )}
              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
                <select
                  value={contribForm.universityId}
                  onChange={(e) => setContribForm({ ...contribForm, universityId: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                >
                  {universities.map((u) => (
                    <option key={u.id} value={u.id}>{u.shortName}</option>
                  ))}
                </select>
                <select
                  value={contribForm.subjectId}
                  onChange={(e) => setContribForm({ ...contribForm, subjectId: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="1">Matrices & Calculus (Maths 1A)</option>
                  <option value="2">Data Structures</option>
                  <option value="3">Operating Systems</option>
                  <option value="4">Database Management Systems</option>
                </select>
                <input
                  type="text"
                  value={contribForm.regulationCode}
                  onChange={(e) => setContribForm({ ...contribForm, regulationCode: e.target.value })}
                  placeholder="Regulation (e.g. R22)"
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  value={contribForm.examYear}
                  onChange={(e) => setContribForm({ ...contribForm, examYear: e.target.value })}
                  placeholder="Exam Year"
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  type="file"
                  accept=".pdf,image/png,image/jpeg"
                  onChange={(e) => setContribForm({ ...contribForm, file: e.target.files?.[0] || null })}
                  className="text-xs"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-secondary px-5 py-2 text-xs font-semibold text-white hover:bg-secondary-dark"
              >
                Submit for Verification
              </button>
            </form>
          )}
        </div>
      )}

      {/* Filters */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          loadPapers();
        }}
        className="mt-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft sm:grid-cols-2 lg:grid-cols-5"
      >
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={filters.query}
            onChange={(e) => setFilters({ ...filters, query: e.target.value })}
            placeholder="Search subject, paper code, or exam name..."
            className="w-full rounded-xl border border-slate-200 bg-surface py-2.5 pl-9 pr-3 text-sm focus:border-secondary focus:bg-white focus:outline-none"
          />
        </div>
        <select
          value={filters.universityCode}
          onChange={(e) => {
            const next = { ...filters, universityCode: e.target.value };
            setFilters(next);
            loadPapers(next);
          }}
          className="rounded-xl border border-slate-200 bg-surface px-3 py-2.5 text-sm"
        >
          <option value="">All Universities</option>
          {universities.map((u) => (
            <option key={u.id} value={u.code}>{u.shortName}</option>
          ))}
        </select>
        <select
          value={filters.year}
          onChange={(e) => {
            const next = { ...filters, year: e.target.value };
            setFilters(next);
            loadPapers(next);
          }}
          className="rounded-xl border border-slate-200 bg-surface px-3 py-2.5 text-sm"
        >
          <option value="">All Years</option>
          {[2024, 2023, 2022, 2021, 2020].map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
        <button
          type="submit"
          className="rounded-xl bg-secondary px-4 py-2.5 text-sm font-semibold text-white hover:bg-secondary-dark"
        >
          Apply Filters
        </button>
      </form>

      {/* Papers List */}
      <div className="mt-8">
        {loading ? (
          <LoadingState message="Loading question papers..." />
        ) : error ? (
          <ErrorState message={error} onRetry={() => loadPapers()} />
        ) : papers.length === 0 ? (
          <EmptyState title="No papers matched these filters" description="Reset your year or university filter to view available demo papers." />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {papers.map((paper) => (
              <div
                key={paper.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:border-secondary/40"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-primary/5 px-2.5 py-1 text-xs font-bold text-primary">
                      <FileText className="h-3.5 w-3.5 text-secondary" />
                      {paper.universityShortName} • {paper.regulation}
                    </span>
                    <StatusBadge variant={paper.sampleDemo ? 'demo' : 'success'}>
                      {paper.sampleDemo ? 'Demo Sample Data' : 'Verified'}
                    </StatusBadge>
                  </div>
                  <h2 className="mt-3 text-base font-bold text-ink">{paper.subjectName}</h2>
                  <p className="mt-1 text-xs font-medium text-muted">
                    {paper.course} • {paper.branch} • Sem {paper.semester} • {paper.examYear} ({paper.examType})
                  </p>
                  <p className="mt-2 text-xs text-slate-600">{paper.examinationName}</p>
                  <p className="mt-2 text-[11px] font-semibold text-secondary">
                    {paper.questionCount} indexed questions • Max Marks: {paper.maxMarks}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                  <button
                    type="button"
                    onClick={() => openPaperModal(paper.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-primary hover:bg-surface"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Questions
                  </button>

                  <div className="flex items-center gap-2">
                    {paper.subjectId && (
                      <Link
                        to={`/exam-intelligence?subjectId=${paper.subjectId}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-secondary/10 px-2.5 py-1.5 text-xs font-semibold text-secondary hover:bg-secondary/20"
                      >
                        <BarChart3 className="h-3.5 w-3.5" />
                        Probability
                      </Link>
                    )}
                    {!paper.downloadPermitted && (
                      <span
                        title="Downloads enabled only for verified open-access/authorised PDFs"
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs text-slate-500"
                      >
                        <Lock className="h-3 w-3" />
                        Preview Only
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* In-App Question Paper Preview Modal */}
      {(detailLoading || activePaper) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/50 p-4 backdrop-blur-sm">
          <div className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-card sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                {activePaper?.summary?.sampleDemo && (
                  <StatusBadge variant="demo">Demo Sample Paper — For Practice & Illustration</StatusBadge>
                )}
                <h2 className="mt-2 text-xl font-extrabold text-primary">
                  {activePaper?.summary?.examinationName || 'Loading paper...'}
                </h2>
                {activePaper?.summary && (
                  <p className="mt-1 text-xs text-muted">
                    {activePaper.summary.universityShortName} • {activePaper.summary.regulation} •{' '}
                    {activePaper.summary.subjectCode} {activePaper.summary.subjectName} • Max Marks:{' '}
                    {activePaper.summary.maxMarks}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActivePaper(null)}
                className="rounded-lg border border-slate-200 p-2 text-muted hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {detailLoading ? (
              <div className="py-8">
                <LoadingState message="Loading structured question paper..." />
              </div>
            ) : activePaper?.questions?.length === 0 ? (
              <p className="py-6 text-sm text-muted">No individual questions extracted yet for this paper.</p>
            ) : (
              <div className="mt-5 space-y-4">
                {activePaper.questions.map((q) => (
                  <div key={q.id} className="rounded-2xl border border-slate-200 bg-surface p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-primary">Question {q.questionNumber}</span>
                      <div className="flex items-center gap-2">
                        <StatusBadge variant="neutral">{q.difficultyLevel}</StatusBadge>
                        <span className="rounded-md bg-secondary/10 px-2 py-0.5 text-xs font-bold text-secondary">
                          {q.marks} Marks
                        </span>
                      </div>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink">{q.questionText}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
