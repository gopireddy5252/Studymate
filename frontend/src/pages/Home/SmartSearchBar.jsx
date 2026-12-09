import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Loader2, ArrowUpRight, X } from 'lucide-react';
import { homeService } from '../../services/homeService';

const SEARCH_CATEGORIES = [
  { id: 'ALL', label: 'All' },
  { id: 'BOOKS', label: 'Books' },
  { id: 'SUBJECTS', label: 'Subjects' },
  { id: 'UNIVERSITIES', label: 'Universities' },
  { id: 'PAPERS', label: 'Previous Papers' },
];

export default function SmartSearchBar() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('ALL');
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const runSearch = async (targetQuery, targetCategory) => {
    const trimmed = targetQuery.trim();
    if (!trimmed) {
      setResults([]);
      setHasSearched(false);
      setError('');
      return;
    }

    setLoading(true);
    setError('');
    setHasSearched(true);
    try {
      const data = await homeService.search(trimmed, targetCategory);
      setResults(data || []);
    } catch (err) {
      setError(err.message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runSearch(query, category);
  };

  const handleCategoryChange = (catId) => {
    setCategory(catId);
    if (query.trim()) {
      runSearch(query, catId);
    }
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
    setHasSearched(false);
    setError('');
  };

  return (
    <div className="mx-auto max-w-4xl">
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-card sm:p-4">
        <div className="mb-3 flex flex-wrap items-center gap-1.5">
          {SEARCH_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                category === cat.id
                  ? 'bg-primary text-white'
                  : 'bg-surface text-muted hover:bg-slate-200/70 hover:text-ink'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search books, subjects, universities or previous question papers..."
              aria-label="Search books, subjects, universities or previous question papers"
              className="w-full rounded-xl border border-slate-200 bg-surface py-3 pl-11 pr-10 text-sm text-ink placeholder:text-muted focus:border-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/20"
            />
            {query && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:bg-slate-200 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-secondary-dark disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            Search
          </button>
        </form>

        {/* Quick suggestions */}
        <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-muted">
          <span>Try:</span>
          {['Matrices', 'JNTUH', 'Grewal', 'Data Structures'].map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => {
                setQuery(sample);
                runSearch(sample, category);
              }}
              className="rounded-md bg-surface px-2 py-0.5 font-medium text-primary hover:bg-secondary/10 hover:text-secondary"
            >
              {sample}
            </button>
          ))}
        </div>

        {/* Live backend results */}
        {hasSearched && (
          <div className="mt-4 border-t border-slate-100 pt-3">
            {loading ? (
              <p className="py-3 text-center text-xs font-medium text-muted">Searching StudyMate catalogue...</p>
            ) : error ? (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">{error}</p>
            ) : results.length === 0 ? (
              <p className="py-3 text-center text-xs text-muted">
                No matching records found for “{query}”. Try another keyword or switch category.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                {results.map((item) => (
                  <li key={`${item.category}-${item.id}`}>
                    <Link
                      to={item.targetPath}
                      className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 transition hover:bg-surface"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-secondary/10 px-2 py-0.5 text-[10px] font-bold uppercase text-secondary">
                            {item.category}
                          </span>
                          <span className="truncate text-sm font-semibold text-ink">{item.title}</span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-muted">{item.subtitle}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                          {item.badge}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-muted" />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
