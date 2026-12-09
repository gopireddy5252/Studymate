import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Building2, BookOpen, FileText, BarChart3, ChevronRight, Layers } from 'lucide-react';
import { catalogService } from '../../services/catalogService';
import { EmptyState, ErrorState, LoadingState, StatusBadge } from '../../components/common/StateViews';

export default function UniversitiesPage() {
  const [searchParams] = useSearchParams();
  const initialCode = searchParams.get('code') || '';
  const initialLevel = searchParams.get('level') || '';

  const [universities, setUniversities] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [branches, setBranches] = useState([]);
  const [regulations, setRegulations] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [offerings, setOfferings] = useState([]);
  const [syllabus, setSyllabus] = useState(null);

  const [selectedUniId, setSelectedUniId] = useState('');
  const [selectedProgramId, setSelectedProgramId] = useState('');
  const [selectedBranchId, setSelectedBranchId] = useState('');
  const [selectedRegulationId, setSelectedRegulationId] = useState('');
  const [selectedSemesterId, setSelectedSemesterId] = useState('');
  const [selectedOfferingId, setSelectedOfferingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [syllabusLoading, setSyllabusLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([catalogService.getUniversities(), catalogService.getSemesters()])
      .then(([unis, sems]) => {
        setUniversities(unis || []);
        setSemesters(sems || []);
        const matched = initialCode
          ? unis?.find((u) => u.code.toLowerCase() === initialCode.toLowerCase())
          : unis?.[0];
        if (matched) {
          setSelectedUniId(String(matched.id));
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [initialCode]);

  useEffect(() => {
    if (!selectedUniId) {
      setPrograms([]);
      setRegulations([]);
      return;
    }
    Promise.all([
      catalogService.getPrograms(selectedUniId),
      catalogService.getRegulations(selectedUniId),
    ])
      .then(([progs, regs]) => {
        setPrograms(progs || []);
        setRegulations(regs || []);
        const matchedProg = initialLevel
          ? progs?.find((p) => p.level.toLowerCase() === initialLevel.toLowerCase())
          : progs?.[0];
        setSelectedProgramId(matchedProg ? String(matchedProg.id) : '');
        setSelectedRegulationId('');
      })
      .catch(() => {});
  }, [selectedUniId, initialLevel]);

  useEffect(() => {
    if (!selectedProgramId) {
      setBranches([]);
      setSelectedBranchId('');
      return;
    }
    catalogService
      .getBranches(selectedProgramId)
      .then((list) => {
        setBranches(list || []);
        setSelectedBranchId('');
      })
      .catch(() => {});
  }, [selectedProgramId]);

  useEffect(() => {
    if (!selectedUniId) return;
    catalogService
      .getOfferings({
        universityId: selectedUniId || undefined,
        programId: selectedProgramId || undefined,
        branchId: selectedBranchId || undefined,
        regulationId: selectedRegulationId || undefined,
        semesterId: selectedSemesterId || undefined,
      })
      .then((list) => {
        setOfferings(list || []);
        if (list?.length > 0) {
          loadSyllabus(list[0].offeringId);
        } else {
          setSelectedOfferingId(null);
          setSyllabus(null);
        }
      })
      .catch(() => {});
  }, [selectedUniId, selectedProgramId, selectedBranchId, selectedRegulationId, selectedSemesterId]);

  const loadSyllabus = async (offeringId) => {
    setSelectedOfferingId(offeringId);
    setSyllabusLoading(true);
    try {
      const data = await catalogService.getSyllabus(offeringId);
      setSyllabus(data);
    } catch {
      setSyllabus(null);
    } finally {
      setSyllabusLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <LoadingState message="Loading university academic catalogue..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ErrorState message={error} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-secondary">
            Academic Hierarchy Explorer
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-primary">
            Universities, Regulations & Syllabus
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Navigate University → Course → Branch → Regulation → Semester → Subject → Unit → Topic.
          </p>
        </div>
      </div>

      {/* Cascading Filter Bar */}
      <div className="mt-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-primary">University</label>
          <select
            value={selectedUniId}
            onChange={(e) => setSelectedUniId(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-surface px-3 py-2.5 text-sm font-medium focus:border-secondary focus:bg-white focus:outline-none"
          >
            {universities.map((u) => (
              <option key={u.id} value={u.id}>{u.shortName} — {u.state}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-primary">Course / Program</label>
          <select
            value={selectedProgramId}
            onChange={(e) => setSelectedProgramId(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-surface px-3 py-2.5 text-sm font-medium focus:border-secondary focus:bg-white focus:outline-none"
          >
            <option value="">All Courses</option>
            {programs.map((p) => (
              <option key={p.id} value={p.id}>{p.level} ({p.name})</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-primary">Branch</label>
          <select
            value={selectedBranchId}
            onChange={(e) => setSelectedBranchId(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-surface px-3 py-2.5 text-sm font-medium focus:border-secondary focus:bg-white focus:outline-none"
          >
            <option value="">All Branches</option>
            {branches.map((b) => (
              <option key={b.id} value={b.id}>{b.code} — {b.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-primary">Regulation</label>
          <select
            value={selectedRegulationId}
            onChange={(e) => setSelectedRegulationId(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-surface px-3 py-2.5 text-sm font-medium focus:border-secondary focus:bg-white focus:outline-none"
          >
            <option value="">All Regulations</option>
            {regulations.map((r) => (
              <option key={r.id} value={r.id}>{r.code} ({r.effectiveFromYear})</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-primary">Semester</label>
          <select
            value={selectedSemesterId}
            onChange={(e) => setSelectedSemesterId(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-surface px-3 py-2.5 text-sm font-medium focus:border-secondary focus:bg-white focus:outline-none"
          >
            <option value="">All Semesters</option>
            {semesters.map((s) => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Subject Offerings & Syllabus Split View */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted">
            Mapped Subjects ({offerings.length})
          </h2>

          {offerings.length === 0 ? (
            <EmptyState
              title="No subjects mapped for this combination"
              description="Try choosing 'All Branches', 'All Regulations', or 'All Semesters' to explore available demo subjects."
            />
          ) : (
            offerings.map((item) => {
              const active = selectedOfferingId === item.offeringId;
              return (
                <button
                  key={item.offeringId}
                  type="button"
                  onClick={() => loadSyllabus(item.offeringId)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    active
                      ? 'border-secondary bg-white shadow-card ring-1 ring-secondary/30'
                      : 'border-slate-200 bg-white/80 hover:border-secondary/40 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-primary/5 px-2 py-0.5 text-xs font-bold text-primary">
                      {item.subjectCode} • {item.regulationCode} • Sem {item.semesterCode}
                    </span>
                    <ChevronRight className={`h-4 w-4 ${active ? 'text-secondary' : 'text-muted'}`} />
                  </div>
                  <h3 className="mt-2 text-base font-bold text-ink">{item.subjectName}</h3>
                  <p className="mt-1 text-xs text-muted">
                    {item.universityName} • {item.programLevel} {item.branchCode} • {item.credits} Credits
                  </p>
                </button>
              );
            })
          )}
        </div>

        <div className="lg:col-span-7">
          {syllabusLoading ? (
            <LoadingState message="Loading syllabus units and topics..." />
          ) : !syllabus ? (
            <EmptyState
              title="Select a subject to inspect its syllabus"
              description="Choose any subject on the left to view unit-wise topics, textbooks, past papers, and exam probability."
            />
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <StatusBadge variant="demo">
                      {syllabus.verificationStatus === 'SAMPLE_DEMO' ? 'Demo Sample Syllabus' : syllabus.verificationStatus}
                    </StatusBadge>
                    <span className="text-xs font-semibold text-muted">{syllabus.versionLabel}</span>
                  </div>
                  <h2 className="mt-2 text-xl font-extrabold text-primary">{syllabus.subjectName}</h2>
                  <p className="text-xs text-muted">
                    {syllabus.universityShortName} • {syllabus.regulationCode} • {syllabus.semesterLabel}
                  </p>
                </div>
              </div>

              {/* Action shortcuts */}
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  to={`/books?q=${encodeURIComponent(syllabus.subjectName)}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-surface px-3.5 py-2 text-xs font-semibold text-primary hover:border-secondary/40 hover:bg-white"
                >
                  <BookOpen className="h-4 w-4 text-secondary" />
                  Discover Textbooks Online
                </Link>
                <Link
                  to={`/papers?query=${encodeURIComponent(syllabus.subjectCode)}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-surface px-3.5 py-2 text-xs font-semibold text-primary hover:border-secondary/40 hover:bg-white"
                >
                  <FileText className="h-4 w-4 text-secondary" />
                  View Question Papers
                </Link>
                {offerings.find((o) => o.offeringId === syllabus.offeringId)?.subjectId && (
                  <Link
                    to={`/exam-intelligence?subjectId=${offerings.find((o) => o.offeringId === syllabus.offeringId).subjectId}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-secondary px-3.5 py-2 text-xs font-semibold text-white hover:bg-secondary-dark"
                  >
                    <BarChart3 className="h-4 w-4" />
                    Check Topic Probability
                  </Link>
                )}
              </div>

              {/* Units & Topics */}
              <div className="mt-6 space-y-4">
                {syllabus.units?.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-300 bg-surface p-6 text-center text-xs text-muted">
                    Unit-level syllabus topics for this offering are pending verification.
                  </div>
                ) : (
                  syllabus.units.map((unit) => (
                    <div key={unit.id} className="rounded-2xl border border-slate-200 bg-surface p-4">
                      <div className="flex items-center gap-2">
                        <Layers className="h-4 w-4 text-secondary" />
                        <h3 className="text-sm font-bold text-primary">
                          Unit {unit.unitNumber}: {unit.title}
                        </h3>
                      </div>
                      {unit.summary && <p className="mt-1 text-xs text-muted">{unit.summary}</p>}
                      {unit.topics?.length > 0 && (
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {unit.topics.map((topic) => (
                            <li
                              key={topic.id}
                              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-ink"
                            >
                              {topic.title}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
