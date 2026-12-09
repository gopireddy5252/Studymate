import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  FileText,
  Languages,
  BrainCircuit,
  Download,
  Sparkles,
  ArrowRight,
  GraduationCap,
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { homeService } from '../../services/homeService';
import { ErrorState, LoadingState } from '../../components/common/StateViews';
import UniversityCard from '../../components/cards/UniversityCard';
import PaperCard from '../../components/cards/PaperCard';
import BookCard from '../../components/cards/BookCard';
import HeroIllustration from './HeroIllustration';
import SmartSearchBar from './SmartSearchBar';

const FEATURES = [
  {
    title: 'BOOK DISCOVERY',
    description: 'Find the right textbooks for your university, semester and subject.',
    icon: BookOpen,
    to: '/books',
  },
  {
    title: 'PREVIOUS QUESTION PAPERS',
    description: 'Explore year-wise university examination papers and practise with confidence.',
    icon: FileText,
    to: '/papers',
  },
  {
    title: 'MULTILINGUAL LEARNING',
    description: 'Understand English textbooks in Telugu, Hindi, Tamil and other supported languages.',
    icon: Languages,
    to: '/learning',
  },
  {
    title: 'AI EXAM INTELLIGENCE',
    description: 'Discover frequently appearing topics, question patterns and historical marks distribution.',
    icon: BrainCircuit,
    to: '/exam-intelligence',
  },
  {
    title: 'FREE DOWNLOAD CENTRE',
    description: 'Access legally available textbooks, syllabus documents, question papers and study resources.',
    icon: Download,
    to: '/downloads',
  },
  {
    title: 'SMART STUDY ASSISTANT',
    description: 'Get simple explanations, practice questions and personalised study guidance.',
    icon: Sparkles,
    to: '/learning',
  },
];

const WORKFLOW_STEPS = [
  { step: '01', title: 'Select your university', desc: 'Start with JNTUH, JNTUA, Osmania University, or GITAM University.' },
  { step: '02', title: 'Choose course, semester & subject', desc: 'Filter accurately by branch and regulation without syllabus confusion.' },
  { step: '03', title: 'Discover books & previous papers', desc: 'Inspect syllabus-mapped textbooks, open resources, and 5-year paper trends.' },
  { step: '04', title: 'Learn & prepare in your language', desc: 'Switch smoothly between English and Telugu, Hindi, or Tamil explanations.' },
];

export default function HomePage() {
  const { t } = useLanguage();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadSummary = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await homeService.getSummary();
      setSummary(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSummary();
  }, []);

  return (
    <div>
      {/* B. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-secondary/20 bg-secondary/5 px-3.5 py-1.5 text-xs font-semibold text-secondary">
                <ShieldCheck className="h-4 w-4 text-success" />
                Free Forever for Students • No Paywalls • Multilingual
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-primary sm:text-5xl lg:leading-[1.12]">
                {t.heroTitle}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {t.heroSubtitle}
              </p>

              {/* Inspirational Quote */}
              <blockquote className="mt-6 rounded-2xl border-l-4 border-accent bg-surface p-4 sm:p-5">
                <p className="text-sm font-semibold italic text-primary sm:text-base">
                  “{t.quote}”
                </p>
                <footer className="mt-1.5 text-xs font-bold uppercase tracking-wider text-secondary">
                  {t.quoteAuthor}
                </footer>
              </blockquote>

              <p className="mt-4 text-sm font-medium text-ink/80">{t.supportingMsg}</p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/learning"
                  className="inline-flex items-center gap-2 rounded-xl bg-secondary px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-secondary-dark"
                >
                  {t.ctaPrimary}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/universities"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-primary transition hover:border-primary/40 hover:bg-surface"
                >
                  {t.ctaSecondary}
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="lg:col-span-5"
            >
              <HeroIllustration />
            </motion.div>
          </div>

          {/* C. SMART ACADEMIC SEARCH */}
          <div className="mt-10">
            <SmartSearchBar />
          </div>
        </div>
      </section>

      {/* D. EXPLORE YOUR UNIVERSITY */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-secondary">
              University → Course → Branch → Regulation → Semester → Subject
            </span>
            <h2 className="mt-1 text-2xl font-bold text-primary sm:text-3xl">Explore Your University</h2>
            <p className="mt-1.5 text-sm text-muted">
              Structured academic catalogues across Indian universities with distinct regulation support.
            </p>
          </div>
          <Link
            to="/universities"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:underline"
          >
            View full academic hierarchy
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7">
          {loading ? (
            <LoadingState message="Loading university catalogue from StudyMate API..." />
          ) : error ? (
            <ErrorState message={error} onRetry={loadSummary} />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {summary?.universities?.map((uni) => (
                <UniversityCard key={uni.id} university={uni} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* E. EXPLORE BY ACADEMIC LEVEL */}
      <section className="border-y border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-primary sm:text-3xl">Explore by Academic Level</h2>
            <p className="mt-1.5 text-sm text-muted">
              Jump directly to degree-level resources, syllabus structures, and exam prep.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {(summary?.academicLevels || ['B.Tech', 'B.Sc', 'B.Com', 'BBA', 'MCA', 'MBA', 'M.Tech', 'Other Courses']).map(
              (level) => (
                <Link
                  key={level}
                  to={`/universities?level=${encodeURIComponent(level)}`}
                  className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-surface p-4 text-center transition hover:-translate-y-0.5 hover:border-secondary/40 hover:bg-white hover:shadow-soft"
                >
                  <GraduationCap className="h-6 w-6 text-secondary" />
                  <span className="mt-2 text-sm font-bold text-primary">{level}</span>
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* F. MAIN FEATURE SHOWCASE */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-secondary">Platform Capabilities</span>
          <h2 className="mt-1 text-2xl font-bold text-primary sm:text-3xl">
            Everything You Need for Smarter Exam Preparation
          </h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <Link
                key={feat.title}
                to={feat.to}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-secondary/40 hover:shadow-card"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/10 text-secondary transition group-hover:bg-secondary group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-sm font-extrabold tracking-wide text-primary">{feat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{feat.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* G. HOW STUDYMATE WORKS */}
      <section className="border-y border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary">Simple 4-Step Flow</span>
            <h2 className="mt-1 text-2xl font-bold text-primary sm:text-3xl">How StudyMate Works</h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <div key={item.step} className="relative rounded-2xl border border-slate-200 bg-surface p-6">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-xs font-extrabold text-accent">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. LANGUAGE LEARNING SHOWCASE */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-primary text-white shadow-card">
          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-accent">
                <Languages className="h-4 w-4" />
                Multilingual Textbook Reader
              </span>
              <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
                Understand Complex Concepts in Your Mother Tongue
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Read academic definitions side by side in English and Telugu—preserving technical terms and formulas while clearly marking AI-assisted translations.
              </p>
              <Link
                to="/learning"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-primary transition hover:bg-accent-light"
              >
                Explore Multilingual Learning
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl bg-white p-5 text-ink">
                <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                  Original • English
                </span>
                <p className="mt-3 text-base font-medium leading-relaxed text-primary">
                  “Data structures are ways of organising and storing data efficiently.”
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs text-muted">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  Core syllabus definition
                </div>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                    Translated • తెలుగు (Telugu)
                  </span>
                  <span className="rounded bg-white/15 px-2 py-0.5 text-[10px] font-semibold">AI Assisted</span>
                </div>
                <p className="telugu-text mt-3 text-base font-medium leading-relaxed text-white">
                  “డేటా స్ట్రక్చర్స్ అనేవి సమాచారాన్ని సమర్థవంతంగా క్రమబద్ధీకరించి నిల్వ చేయడానికి ఉపయోగించే పద్ధతులు.”
                </p>
                <p className="mt-4 text-[11px] text-slate-300">
                  Supports side-by-side glossary & correction feedback.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* I. PREVIOUS PAPER SHOWCASE */}
      {!loading && !error && summary?.samplePapers?.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900 border border-amber-200">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Demo Sample Papers — Labeled Transparently
                </div>
                <h2 className="mt-2 text-2xl font-bold text-primary sm:text-3xl">
                  Previous Question Papers & 5-Year Trends
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Explore examination formats and AI topic probability insights. Demo sample records are clearly marked.
                </p>
              </div>
              <Link
                to="/papers"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:underline"
              >
                Browse all question papers
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {summary.samplePapers.slice(0, 6).map((paper) => (
                <PaperCard key={paper.id} paper={paper} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* J. BOOK DISCOVERY SHOWCASE */}
      {!loading && !error && summary?.showcaseBooks?.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Copyright-Respecting Discovery
              </span>
              <h2 className="mt-1 text-2xl font-bold text-primary sm:text-3xl">
                Recommended Textbooks & Open-Access Books
              </h2>
              <p className="mt-1 text-sm text-muted">
                Verified ISBN editions, open-access downloads where licensed, and external library/seller links for commercial texts.
              </p>
            </div>
            <Link
              to="/books"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:underline"
            >
              Explore Book Discovery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {summary.showcaseBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </section>
      )}

      {/* K. FINAL CTA */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold text-primary sm:text-4xl">
            Your Learning. Your Language. Your Future.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted">
            Start exploring a smarter way to learn. No subscriptions. No premium barriers. Just knowledge for everyone.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-secondary px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-secondary-dark"
            >
              Start Learning for Free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/exam-intelligence"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-surface px-7 py-3.5 text-sm font-semibold text-primary transition hover:bg-white"
            >
              Explore Exam Probability
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
