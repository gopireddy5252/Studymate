import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Globe, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';

export function StudyMateLogo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 group focus:outline-none">
      <div className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${light ? 'bg-white/10 text-white' : 'bg-primary text-white shadow-soft'}`}>
        {/* Custom book + continuous learning loop SVG */}
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M5 7.5C5 6.4 5.9 5.5 7 5.5H13.5C14.88 5.5 16 6.62 16 8V25.5C16 24.4 15.1 23.5 14 23.5H7C5.9 23.5 5 22.6 5 21.5V7.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M27 7.5C27 6.4 26.1 5.5 25 5.5H18.5C17.12 5.5 16 6.62 16 8V25.5C16 24.4 16.9 23.5 18 23.5H25C26.1 23.5 27 22.6 27 21.5V7.5Z"
            stroke="#F4B942"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M11 13.5C12.5 11.5 19.5 11.5 21 13.5"
            stroke="#356AE6"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className={`text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-primary'}`}>
          Study<span className="text-secondary">Mate</span>
        </span>
        <span className={`text-[10px] font-medium tracking-wide ${light ? 'text-slate-300' : 'text-muted'}`}>
          FREE ACADEMIC PLATFORM
        </span>
      </div>
    </Link>
  );
}

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/books', label: 'Explore Books' },
  { to: '/papers', label: 'Previous Papers' },
  { to: '/universities', label: 'Universities' },
  { to: '/learning', label: 'AI Learning' },
  { to: '/about', label: 'About Us' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, changeLanguage, languages, t } = useLanguage();
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <StudyMateLogo />

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-secondary/10 text-secondary'
                    : 'text-ink/80 hover:bg-surface hover:text-primary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-3 lg:flex">
          <div className="relative flex items-center rounded-lg border border-slate-200 bg-surface px-2.5 py-1.5">
            <Globe className="mr-1.5 h-4 w-4 text-secondary" />
            <label htmlFor="lang-select" className="sr-only">
              Select Language
            </label>
            <select
              id="lang-select"
              value={language}
              onChange={(e) => changeLanguage(e.target.value)}
              className="bg-transparent text-xs font-semibold text-ink focus:outline-none cursor-pointer"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeLabel}
                </option>
              ))}
            </select>
          </div>

          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-semibold text-primary transition hover:bg-surface"
              >
                <LayoutDashboard className="h-4 w-4" />
                {user?.fullName?.split(' ')[0] || 'Dashboard'}
              </Link>
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:bg-slate-100 hover:text-ink"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-3.5 py-2 text-sm font-semibold text-primary transition hover:bg-surface"
              >
                {t.login}
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-secondary px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-secondary-dark"
              >
                {t.getStarted}
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-primary lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-secondary/10 text-secondary' : 'text-ink hover:bg-surface'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4">
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-surface px-3 py-2">
              <span className="flex items-center gap-2 text-xs font-semibold text-muted">
                <Globe className="h-4 w-4 text-secondary" />
                Language
              </span>
              <select
                value={language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="bg-transparent text-xs font-semibold text-primary focus:outline-none"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeLabel}
                  </option>
                ))}
              </select>
            </div>

            {isAuthenticated ? (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-slate-200 py-2.5 text-center text-sm font-semibold text-primary"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="rounded-lg bg-slate-100 py-2.5 text-center text-sm font-semibold text-ink"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-slate-200 py-2.5 text-center text-sm font-semibold text-primary"
                >
                  {t.login}
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-secondary py-2.5 text-center text-sm font-semibold text-white"
                >
                  {t.getStarted}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
