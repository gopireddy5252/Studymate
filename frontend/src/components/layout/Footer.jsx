import React from 'react';
import { Link } from 'react-router-dom';
import { StudyMateLogo } from '../navigation/Navbar';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-primary text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <StudyMateLogo light />
            <p className="text-sm leading-relaxed text-slate-300">
              Every Subject. Every Book. Every Language. One Learning Platform — built free for university students across India.
            </p>
            <p className="inline-block rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-accent">
              “Knowledge grows when it is shared.”
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-white transition">About StudyMate</Link></li>
              <li><Link to="/universities" className="hover:text-white transition">Explore Universities</Link></li>
              <li><Link to="/books" className="hover:text-white transition">Discover Books</Link></li>
              <li><Link to="/papers" className="hover:text-white transition">Previous Papers</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Learning Tools</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/learning" className="hover:text-white transition">Multilingual Learning</Link></li>
              <li><Link to="/exam-intelligence" className="hover:text-white transition">AI Exam Intelligence</Link></li>
              <li><Link to="/downloads" className="hover:text-white transition">Free Download Centre</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Policies & Trust</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition">Terms and Conditions</Link></li>
              <li><Link to="/copyright" className="hover:text-white transition">Copyright and Content Policy</Link></li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              StudyMate never sells student data, never places paywalls on education, and only enables downloads where rights permit.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} StudyMate Open Education Initiative. Free for students.</p>
          <p>Clearly distinguishes verified university records, demo samples, and AI-assisted study guidance.</p>
        </div>
      </div>
    </footer>
  );
}
