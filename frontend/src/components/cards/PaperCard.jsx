import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Lock, Download, FileText } from 'lucide-react';
import { StatusBadge } from '../common/StateViews';

export default function PaperCard({ paper }) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:border-secondary/40 hover:shadow-card">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-lg bg-primary/5 px-2.5 py-1 text-xs font-bold text-primary">
              <FileText className="h-3.5 w-3.5 text-secondary" />
              {paper.universityShortName}
            </span>
            <span className="text-xs font-semibold text-muted">
              {paper.regulation} • Sem {paper.semester}
            </span>
          </div>
          <StatusBadge variant={paper.sampleDemo ? 'demo' : 'success'}>
            {paper.sampleDemo ? 'Demo Sample Data' : 'Verified Paper'}
          </StatusBadge>
        </div>

        <h3 className="mt-3 text-base font-bold text-ink leading-snug">{paper.subjectName}</h3>
        <p className="mt-1 text-xs font-medium text-muted">
          {paper.course} • {paper.branch} • {paper.examYear} ({paper.examType})
        </p>
        <p className="mt-2 text-xs text-slate-600 line-clamp-2">{paper.examinationName}</p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
        <span className="text-xs font-medium text-muted">
          PDF: {paper.downloadPermitted ? 'Permitted' : 'Preview Only'}
        </span>

        <div className="flex items-center gap-2">
          <Link
            to={`/papers?paperId=${paper.id}`}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-primary transition hover:bg-surface"
          >
            <Eye className="h-3.5 w-3.5" />
            View
          </Link>
          {paper.downloadPermitted ? (
            <Link
              to={`/papers?paperId=${paper.id}&action=download`}
              className="inline-flex items-center gap-1 rounded-lg bg-secondary px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-secondary-dark"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </Link>
          ) : (
            <span
              title="Download disabled unless open-access or institutionally authorised"
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-500 cursor-not-allowed"
            >
              <Lock className="h-3.5 w-3.5" />
              Restricted
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
