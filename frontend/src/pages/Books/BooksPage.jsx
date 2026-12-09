import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, ExternalLink, Lock, CheckCircle2, Search, Globe } from 'lucide-react';
import { bookService } from '../../services/bookService';
import { EmptyState, ErrorState, LoadingState, StatusBadge } from '../../components/common/StateViews';

const QUICK_TOPICS = [
  'Higher Engineering Mathematics',
  'Data Structures in C',
  'Operating System Concepts',
  'Database System Concepts',
  'Calculus',
];

export default function BooksPage() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [includeOnline, setIncludeOnline] = useState(true);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBooks = async (q, online) => {
    setLoading(true);
    setError('');
    try {
      const data = await bookService.discoverBooks({ query: q, includeOnline: online });
      setBooks(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks(initialQuery, true);
  }, [initialQuery]);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchBooks(query, includeOnline);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-secondary">
          <Globe className="h-4 w-4" />
          StudyMate Syllabus + Live Open Library & Google Books
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-primary">Explore Textbooks</h1>
        <p className="mt-1.5 max-w-3xl text-sm text-muted">
          Search university syllabus textbooks locally and online via Open Library & Google Books. Direct downloads appear strictly for open-access resources; commercial books display verified metadata and external library/preview links.
        </p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSubmit} className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by book title, author, ISBN-13, publisher, or subject..."
              className="w-full rounded-xl border border-slate-200 bg-surface py-3 pl-11 pr-4 text-sm focus:border-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary/20"
            />
          </div>
          <label className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-surface px-4 py-2 text-xs font-semibold text-primary cursor-pointer">
            <input
              type="checkbox"
              checked={includeOnline}
              onChange={(e) => {
                setIncludeOnline(e.target.checked);
                fetchBooks(query, e.target.checked);
              }}
              className="rounded border-slate-300 text-secondary focus:ring-secondary"
            />
            Include Live Online Search
          </label>
          <button
            type="submit"
            className="rounded-xl bg-secondary px-6 py-3 text-sm font-semibold text-white transition hover:bg-secondary-dark"
          >
            Search Books
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted">
          <span>Demo Subject Searches:</span>
          {QUICK_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => {
                setQuery(topic);
                fetchBooks(topic, includeOnline);
              }}
              className="rounded-lg bg-surface px-2.5 py-1 font-medium text-primary hover:bg-secondary/10 hover:text-secondary"
            >
              {topic}
            </button>
          ))}
        </div>
      </form>

      {/* Results */}
      <div className="mt-8">
        {loading ? (
          <LoadingState message="Fetching syllabus books and live Open Library / Google Books metadata..." />
        ) : error ? (
          <ErrorState message={error} onRetry={() => fetchBooks(query, includeOnline)} />
        ) : books.length === 0 ? (
          <EmptyState title="No textbooks matched your search" description="Try searching by author, title, or ISBN." />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {books.map((book) => (
              <div
                key={book.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:border-secondary/40 hover:shadow-card"
              >
                <div>
                  <div className="flex gap-4">
                    {book.coverImageUrl ? (
                      <img
                        src={book.coverImageUrl}
                        alt={book.title}
                        loading="lazy"
                        className="h-32 w-22 shrink-0 rounded-xl border border-slate-200 object-cover shadow-sm"
                      />
                    ) : (
                      <div className="flex h-32 w-22 shrink-0 flex-col justify-between rounded-xl bg-gradient-to-br from-primary to-primary-light p-2.5 text-white">
                        <BookOpen className="h-4 w-4 text-accent" />
                        <p className="line-clamp-3 text-[10px] font-bold leading-tight">{book.title}</p>
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap gap-1.5">
                        <StatusBadge variant={book.localCatalogued ? 'primary' : 'secondary'}>
                          {book.sourceProvider}
                        </StatusBadge>
                        <StatusBadge variant={book.openAccess ? 'success' : 'neutral'}>
                          {book.openAccess ? 'Open Access' : 'Metadata'}
                        </StatusBadge>
                      </div>
                      <h2 className="mt-2 line-clamp-2 text-base font-bold text-ink leading-snug">{book.title}</h2>
                      <p className="mt-1 text-xs font-medium text-muted line-clamp-1">{book.authors}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        {book.publisher || 'Publisher not listed'}
                        {book.publicationYear ? ` • ${book.publicationYear}` : ''}
                      </p>
                      {book.isbn13 && (
                        <p className="mt-1 font-mono text-[11px] text-primary">ISBN: {book.isbn13}</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
                  <span className="inline-flex items-center gap-1 text-xs text-muted">
                    {book.openAccess ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                        Open access
                      </>
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5 text-slate-400" />
                        Preview / Library link
                      </>
                    )}
                  </span>

                  {book.previewUrl && (
                    <a
                      href={book.previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-secondary/30 bg-secondary/5 px-3 py-1.5 text-xs font-semibold text-secondary transition hover:bg-secondary hover:text-white"
                    >
                      {book.openAccess ? 'Read / Open' : 'View on Provider'}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
