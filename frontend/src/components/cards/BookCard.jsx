import React from 'react';
import { BookOpen, ExternalLink, Lock, CheckCircle2 } from 'lucide-react';
import { StatusBadge } from '../common/StateViews';

export default function BookCard({ book }) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:border-secondary/40 hover:shadow-card">
      <div>
        <div className="flex gap-4">
          {/* Clean typographic book cover */}
          <div className="flex h-28 w-20 shrink-0 flex-col justify-between rounded-xl bg-gradient-to-br from-primary to-primary-light p-2.5 text-white shadow-sm">
            <BookOpen className="h-4 w-4 text-accent" />
            <div>
              <p className="line-clamp-2 text-[10px] font-bold leading-tight">{book.title}</p>
              <p className="mt-1 text-[9px] text-slate-300 truncate">{book.edition || 'Reference'}</p>
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <StatusBadge variant={book.openAccess ? 'success' : 'neutral'}>
                {book.openAccess ? 'Open Access' : 'Metadata & Preview'}
              </StatusBadge>
            </div>
            <h3 className="mt-2 line-clamp-2 text-base font-bold text-ink leading-snug">{book.title}</h3>
            <p className="mt-1 text-xs font-medium text-muted truncate">{book.authors}</p>
            <p className="mt-1 text-xs text-slate-500">
              {book.publisher || 'Publisher listed on provider'} {book.edition ? `• ${book.edition}` : ''}
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-1.5 rounded-xl bg-surface p-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-muted">Related Subject</span>
            <span className="font-semibold text-ink truncate max-w-[60%] text-right">{book.subjectName}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted">ISBN-13</span>
            <span className="font-mono text-ink">{book.isbn13 || 'Not listed'}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted">Rights Status</span>
            <span className="font-medium text-ink truncate max-w-[65%] text-right">
              {book.openAccess ? 'Permitted Open License' : 'External Seller / Library'}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
        <span className="inline-flex items-center gap-1 text-xs text-muted">
          {book.openAccess ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-success" />
              Open-access permitted
            </>
          ) : (
            <>
              <Lock className="h-3.5 w-3.5 text-slate-400" />
              No unauthorized PDF
            </>
          )}
        </span>

        {book.previewUrl ? (
          <a
            href={book.previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-secondary/30 bg-secondary/5 px-3 py-1.5 text-xs font-semibold text-secondary transition hover:bg-secondary hover:text-white"
          >
            {book.openAccess ? 'Open Resource' : 'Authorised Link'}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        ) : (
          <span className="text-xs text-muted">Catalogued</span>
        )}
      </div>
    </div>
  );
}
