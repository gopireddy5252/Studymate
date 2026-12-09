import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Loader2, UserPlus, ShieldCheck, ArrowRight } from 'lucide-react';
import { authService } from '../../services/authService';
import { catalogService } from '../../services/catalogService';
import { useAuth } from '../../context/AuthContext';
import { useLanguage, SUPPORTED_LANGUAGES } from '../../context/LanguageContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { loginSession } = useAuth();
  const { changeLanguage } = useLanguage();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      preferredLanguage: 'en',
      universityId: '',
      programId: '',
      branchId: '',
      regulationId: '',
      semesterId: '',
    },
  });

  const [universities, setUniversities] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [branches, setBranches] = useState([]);
  const [regulations, setRegulations] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const selectedUniversityId = watch('universityId');
  const selectedProgramId = watch('programId');
  const passwordValue = watch('password');

  useEffect(() => {
    Promise.all([catalogService.getUniversities(), catalogService.getSemesters()])
      .then(([unis, sems]) => {
        setUniversities(unis || []);
        setSemesters(sems || []);
        if (unis?.length > 0) {
          setValue('universityId', String(unis[0].id));
        }
        if (sems?.length > 0) {
          setValue('semesterId', String(sems[0].id));
        }
      })
      .catch(() => {});
  }, [setValue]);

  useEffect(() => {
    if (!selectedUniversityId) {
      setPrograms([]);
      setRegulations([]);
      return;
    }
    Promise.all([
      catalogService.getPrograms(selectedUniversityId),
      catalogService.getRegulations(selectedUniversityId),
    ])
      .then(([progs, regs]) => {
        setPrograms(progs || []);
        setRegulations(regs || []);
        setValue('programId', progs?.length ? String(progs[0].id) : '');
        setValue('regulationId', regs?.length ? String(regs[0].id) : '');
      })
      .catch(() => {});
  }, [selectedUniversityId, setValue]);

  useEffect(() => {
    if (!selectedProgramId) {
      setBranches([]);
      setValue('branchId', '');
      return;
    }
    catalogService
      .getBranches(selectedProgramId)
      .then((list) => {
        setBranches(list || []);
        setValue('branchId', list?.length ? String(list[0].id) : '');
      })
      .catch(() => {});
  }, [selectedProgramId, setValue]);

  const onSubmit = async (values) => {
    setSubmitting(true);
    setServerError('');
    try {
      const payload = {
        fullName: values.fullName,
        email: values.email,
        password: values.password,
        preferredLanguage: values.preferredLanguage,
        universityId: values.universityId ? Number(values.universityId) : null,
        programId: values.programId ? Number(values.programId) : null,
        branchId: values.branchId ? Number(values.branchId) : null,
        regulationId: values.regulationId ? Number(values.regulationId) : null,
        semesterId: values.semesterId ? Number(values.semesterId) : null,
      };
      const authData = await authService.register(payload);
      loginSession(authData);
      changeLanguage(values.preferredLanguage || 'en');
      navigate('/dashboard');
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
        <div className="border-b border-slate-100 bg-primary px-6 py-7 text-white sm:px-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-accent">
            <ShieldCheck className="h-4 w-4" />
            100% Free Student Account • No Subscriptions
          </div>
          <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">Get Started with StudyMate</h1>
          <p className="mt-1.5 text-sm text-slate-300">
            Personalise your university, regulation, semester, and preferred learning language.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 p-6 sm:p-10">
          {serverError && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {serverError}
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-primary">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                placeholder="e.g., Sai Kiran Reddy"
                {...register('fullName', {
                  required: 'Full name is required',
                  minLength: { value: 2, message: 'Enter at least 2 characters' },
                })}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-surface px-3.5 py-2.5 text-sm focus:border-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
              {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-primary">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@university.edu.in"
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address' },
                })}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-surface px-3.5 py-2.5 text-sm focus:border-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-primary">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Minimum 8 characters"
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 8, message: 'Password must be at least 8 characters' },
                })}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-surface px-3.5 py-2.5 text-sm focus:border-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
              {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-xs font-bold uppercase tracking-wider text-primary">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Re-enter password"
                {...register('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: (val) => val === passwordValue || 'Passwords do not match',
                })}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-surface px-3.5 py-2.5 text-sm focus:border-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
              {errors.confirmPassword && <p className="mt-1 text-xs text-red-600">{errors.confirmPassword.message}</p>}
            </div>
          </div>

          {/* Academic Profile Onboarding */}
          <div className="rounded-2xl border border-slate-200 bg-surface p-5">
            <h2 className="text-sm font-bold text-primary">Academic Profile (Optional — Editable Later)</h2>
            <p className="mt-0.5 text-xs text-muted">
              Select your university, regulation, and semester to tailor syllabus and exam probability views.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label htmlFor="universityId" className="block text-xs font-semibold text-ink">
                  University
                </label>
                <select
                  id="universityId"
                  {...register('universityId')}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-secondary focus:outline-none"
                >
                  <option value="">Select University</option>
                  {universities.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.shortName} — {u.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="programId" className="block text-xs font-semibold text-ink">
                  Course / Program
                </label>
                <select
                  id="programId"
                  {...register('programId')}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-secondary focus:outline-none"
                >
                  <option value="">Select Course</option>
                  {programs.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.level} ({p.name})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="branchId" className="block text-xs font-semibold text-ink">
                  Branch
                </label>
                <select
                  id="branchId"
                  {...register('branchId')}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-secondary focus:outline-none"
                >
                  <option value="">Select Branch</option>
                  {branches.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.code} — {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="regulationId" className="block text-xs font-semibold text-ink">
                  Regulation
                </label>
                <select
                  id="regulationId"
                  {...register('regulationId')}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-secondary focus:outline-none"
                >
                  <option value="">Select Regulation</option>
                  {regulations.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.code} ({r.effectiveFromYear})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="semesterId" className="block text-xs font-semibold text-ink">
                  Current Semester
                </label>
                <select
                  id="semesterId"
                  {...register('semesterId')}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-secondary focus:outline-none"
                >
                  <option value="">Select Semester</option>
                  {semesters.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="preferredLanguage" className="block text-xs font-semibold text-ink">
                  Preferred Language
                </label>
                <select
                  id="preferredLanguage"
                  {...register('preferredLanguage')}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-secondary focus:outline-none"
                >
                  {SUPPORTED_LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.label} ({l.nativeLabel})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-muted">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-secondary hover:underline">
                Login here
              </Link>
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-secondary px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-secondary-dark disabled:opacity-60 sm:w-auto"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
              Create Free Student Account
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
