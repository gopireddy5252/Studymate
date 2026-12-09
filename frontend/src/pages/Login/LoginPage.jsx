import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Loader2, LogIn } from 'lucide-react';
import { authService } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginSession } = useAuth();
  const { changeLanguage } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: '', password: '' },
  });

  const redirectTo = location.state?.from?.pathname || '/dashboard';

  const onSubmit = async (values) => {
    setSubmitting(true);
    setServerError('');
    try {
      const authData = await authService.login(values);
      loginSession(authData);
      if (authData?.user?.preferredLanguage) {
        changeLanguage(authData.user.preferredLanguage);
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-card">
        <span className="text-xs font-bold uppercase tracking-wider text-secondary">Welcome Back</span>
        <h1 className="mt-1.5 text-2xl font-extrabold text-primary">Login to StudyMate</h1>
        <p className="mt-1 text-sm text-muted">
          Access your personalised university dashboard, saved books, and exam intelligence.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          {serverError && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {serverError}
            </div>
          )}

          <div>
            <label htmlFor="login-email" className="block text-xs font-bold uppercase tracking-wider text-primary">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              placeholder="you@university.edu.in"
              {...register('email', { required: 'Email is required' })}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-surface px-3.5 py-2.5 text-sm focus:border-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/20"
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="login-password" className="block text-xs font-bold uppercase tracking-wider text-primary">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter your password"
              {...register('password', { required: 'Password is required' })}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-surface px-3.5 py-2.5 text-sm focus:border-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/20"
            />
            {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-secondary py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-secondary-dark disabled:opacity-60"
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
            Login
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-muted">
          New to StudyMate?{' '}
          <Link to="/register" className="font-semibold text-secondary hover:underline">
            Get Started for Free
          </Link>
        </p>
      </div>
    </div>
  );
}
