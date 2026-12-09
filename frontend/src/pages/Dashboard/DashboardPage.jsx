import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  BookOpen,
  FileText,
  BarChart3,
  Languages,
  Save,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage, SUPPORTED_LANGUAGES } from '../../context/LanguageContext';
import { authService } from '../../services/authService';
import { catalogService } from '../../services/catalogService';
import SmartSearchBar from '../Home/SmartSearchBar';

export default function DashboardPage() {
  const { user, updateUser } = useAuth();
  const { changeLanguage } = useLanguage();

  const [profile, setProfile] = useState(user);
  const [editing, setEditing] = useState(false);
  const [universities, setUniversities] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [branches, setBranches] = useState([]);
  const [regulations, setRegulations] = useState([]);
  const [semesters, setSemesters] = useState([]);

  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    preferredLanguage: user?.preferredLanguage || 'en',
    universityId: user?.universityId || '',
    programId: user?.programId || '',
    branchId: user?.branchId || '',
    regulationId: user?.regulationId || '',
    semesterId: user?.semesterId || '',
  });
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    authService.getProfile().then((fresh) => {
      setProfile(fresh);
      updateUser(fresh);
      setForm({
        fullName: fresh.fullName || '',
        preferredLanguage: fresh.preferredLanguage || 'en',
        universityId: fresh.universityId || '',
        programId: fresh.programId || '',
        branchId: fresh.branchId || '',
        regulationId: fresh.regulationId || '',
        semesterId: fresh.semesterId || '',
      });
    }).catch(() => {});

    Promise.all([catalogService.getUniversities(), catalogService.getSemesters()])
      .then(([u, s]) => {
        setUniversities(u || []);
        setSemesters(s || []);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!form.universityId) return;
    Promise.all([
      catalogService.getPrograms(form.universityId),
      catalogService.getRegulations(form.universityId),
    ]).then(([p, r]) => {
      setPrograms(p || []);
      setRegulations(r || []);
    }).catch(() => {});
  }, [form.universityId]);

  useEffect(() => {
    if (!form.programId) return;
    catalogService.getBranches(form.programId).then((b) => setBranches(b || [])).catch(() => {});
  }, [form.programId]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveMessage('');
    try {
      const updated = await authService.updateProfile({
        fullName: form.fullName,
        preferredLanguage: form.preferredLanguage,
        universityId: form.universityId ? Number(form.universityId) : null,
        programId: form.programId ? Number(form.programId) : null,
        branchId: form.branchId ? Number(form.branchId) : null,
        regulationId: form.regulationId ? Number(form.regulationId) : null,
        semesterId: form.semesterId ? Number(form.semesterId) : null,
      });
      setProfile(updated);
      updateUser(updated);
      changeLanguage(updated.preferredLanguage || 'en');
      setEditing(false);
      setSaveMessage('Academic profile saved.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Welcome Banner */}
      <div className="rounded-3xl bg-primary p-6 text-white shadow-card sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-accent">Student Dashboard</span>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              Welcome back, {profile?.fullName || 'Student'}
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              {profile?.universityCode || 'Select University'} • {profile?.programName || 'Program'} •{' '}
              {profile?.branchName || 'Branch'} • {profile?.regulationCode || 'Regulation'} •{' '}
              {profile?.semesterLabel || 'Semester'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setEditing((v) => !v)}
            className="rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20"
          >
            {editing ? 'Cancel Edit' : 'Edit Academic Profile'}
          </button>
        </div>
      </div>

      {saveMessage && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-success">
          <CheckCircle2 className="h-4 w-4" />
          {saveMessage}
        </div>
      )}

      {/* Editable Academic Profile Form */}
      {editing && (
        <form onSubmit={handleSave} className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-base font-bold text-primary">Update Academic Profile</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-ink">Full Name</label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">University</label>
              <select
                value={form.universityId}
                onChange={(e) => setForm({ ...form, universityId: e.target.value, programId: '', branchId: '', regulationId: '' })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">Select University</option>
                {universities.map((u) => (
                  <option key={u.id} value={u.id}>{u.shortName}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">Course</label>
              <select
                value={form.programId}
                onChange={(e) => setForm({ ...form, programId: e.target.value, branchId: '' })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">Select Course</option>
                {programs.map((p) => (
                  <option key={p.id} value={p.id}>{p.level} — {p.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">Branch</label>
              <select
                value={form.branchId}
                onChange={(e) => setForm({ ...form, branchId: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">Select Branch</option>
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>{b.code} — {b.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">Regulation</label>
              <select
                value={form.regulationId}
                onChange={(e) => setForm({ ...form, regulationId: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">Select Regulation</option>
                {regulations.map((r) => (
                  <option key={r.id} value={r.id}>{r.code}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">Semester</label>
              <select
                value={form.semesterId}
                onChange={(e) => setForm({ ...form, semesterId: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">Select Semester</option>
                {semesters.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink">Preferred Language</label>
              <select
                value={form.preferredLanguage}
                onChange={(e) => setForm({ ...form, preferredLanguage: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>{l.label} ({l.nativeLabel})</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-secondary px-5 py-2.5 text-sm font-semibold text-white hover:bg-secondary-dark"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save Changes
            </button>
          </div>
        </form>
      )}

      {/* Quick Search */}
      <div className="mt-8">
        <SmartSearchBar />
      </div>

      {/* Quick Action Cards */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Link to="/universities" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:border-secondary/40">
          <GraduationCap className="h-6 w-6 text-secondary" />
          <h3 className="mt-3 text-base font-bold text-primary">My Syllabus Catalogue</h3>
          <p className="mt-1 text-xs text-muted">Browse subjects, units, and topics by regulation.</p>
        </Link>
        <Link to="/books" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:border-secondary/40">
          <BookOpen className="h-6 w-6 text-secondary" />
          <h3 className="mt-3 text-base font-bold text-primary">Online Textbooks</h3>
          <p className="mt-1 text-xs text-muted">Search Open Library, Google Books & syllabus texts.</p>
        </Link>
        <Link to="/papers" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:border-secondary/40">
          <FileText className="h-6 w-6 text-secondary" />
          <h3 className="mt-3 text-base font-bold text-primary">Previous Papers</h3>
          <p className="mt-1 text-xs text-muted">Preview demo papers or contribute verified PDFs.</p>
        </Link>
        <Link to="/exam-intelligence" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:border-secondary/40">
          <BarChart3 className="h-6 w-6 text-accent" />
          <h3 className="mt-3 text-base font-bold text-primary">5-Year Exam Probability</h3>
          <p className="mt-1 text-xs text-muted">Check topic frequency & high-priority questions.</p>
        </Link>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
        <div className="flex items-center gap-2 text-sm font-bold text-primary">
          <Languages className="h-4 w-4 text-secondary" />
          Active Profile Summary
        </div>
        <div className="mt-4 grid gap-4 text-xs sm:grid-cols-3 lg:grid-cols-6">
          <div><span className="text-muted">University</span><p className="mt-1 font-semibold text-ink">{profile?.universityShortName || profile?.universityName || 'Not set'}</p></div>
          <div><span className="text-muted">Program</span><p className="mt-1 font-semibold text-ink">{profile?.programName || 'Not set'}</p></div>
          <div><span className="text-muted">Branch</span><p className="mt-1 font-semibold text-ink">{profile?.branchName || 'Not set'}</p></div>
          <div><span className="text-muted">Regulation</span><p className="mt-1 font-semibold text-ink">{profile?.regulationCode || 'Not set'}</p></div>
          <div><span className="text-muted">Academic Year</span><p className="mt-1 font-semibold text-ink">{profile?.academicYearLabel || 'Not set'}</p></div>
          <div><span className="text-muted">Semester</span><p className="mt-1 font-semibold text-ink">{profile?.semesterLabel || 'Not set'}</p></div>
        </div>
      </div>
    </div>
  );
}
