import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, FileCheck2, Mail } from 'lucide-react';

const POLICIES = {
  privacy: {
    title: 'Privacy Policy',
    icon: Shield,
    body: [
      'StudyMate collects only the academic profile details you choose to share (such as your university, branch, regulation, semester, and preferred learning language) to personalise your study catalogue.',
      'We never sell, rent, or monetise student personal information. Contributed question papers never expose your email address or personal contact information publicly.',
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    icon: FileCheck2,
    body: [
      'StudyMate is a free educational platform provided as-is to assist university students with syllabus discovery, book metadata, previous examination analysis, and multilingual learning.',
      'AI-generated translations, explanations, and exam probability indicators are study aids only and do not guarantee exact future examination questions or marks.',
    ],
  },
  copyright: {
    title: 'Copyright and Content Policy',
    icon: Shield,
    body: [
      'StudyMate respects intellectual property and university copyright. Direct file downloads are permitted only when content carries an explicit open licence (such as Creative Commons) or verified institutional permission.',
      'For commercial textbooks, StudyMate displays bibliographic metadata, syllabus mappings, and links to authorised previews, libraries, or sellers without hosting unauthorised PDFs.',
    ],
  },
  contact: {
    title: 'Contact StudyMate',
    icon: Mail,
    body: [
      'Have a syllabus correction, copyright notice, or university catalogue request? Use the platform moderation and contribution workflows once logged in, or contact the StudyMate maintainers via your deployment administrator.',
    ],
  },
};

export default function PolicyPage({ type = 'privacy' }) {
  const entry = POLICIES[type] || POLICIES.privacy;
  const Icon = entry.icon;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
            <Icon className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-bold text-primary">{entry.title}</h1>
        </div>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink/85">
          {entry.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-8 border-t border-slate-100 pt-5">
          <Link to="/" className="text-sm font-semibold text-secondary hover:underline">
            ← Back to StudyMate Home
          </Link>
        </div>
      </div>
    </div>
  );
}
