'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, User } from '@firebase/auth';
import { auth } from '@/firebase';
import { analytics, logEvent } from '@/firebase';
import Head from 'next/head';

/* ── tiny icon components (avoids heavy icon lib on this page) ── */
const CheckIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);
const ChevronIcon = ({ open }: { open: boolean }) => (
  <svg
    className={`w-5 h-5 text-indigo-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

/* ── FAQ accordion item ── */
function FaqItem({ q, a }: { q: string; a: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 last:border-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex justify-between items-center py-5 text-left gap-4"
      >
        <span className="text-base font-semibold text-slate-800 leading-snug">{q}</span>
        <ChevronIcon open={open} />
      </button>
      {open && (
        <div className="pb-5 text-sm text-slate-600 leading-relaxed animate-fade-in">
          {a}
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════ */
const HomePage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [showTryItFreeDialog, setShowTryItFreeDialog] = useState(false);

  useEffect(() => {
    if (analytics) logEvent(analytics, 'homepage_view');
  }, []);

  useEffect(() => {
    if (auth) {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
      });
      return () => unsubscribe();
    }
  }, []);

  const goToResume = () => {
    if (analytics) logEvent(analytics, 'home_enhance_resume');
    router.push('/resume-information');
  };

  const goToInterview = () => {
    if (analytics) logEvent(analytics, 'home_mock_interview');
    router.push('/interview-ready');
  };

  const goToLogin = () => {
    if (analytics) logEvent(analytics, 'tryit_login');
    router.push('/login');
  };

  const handleTryItFreeClick = () => {
    if (user) {
      setShowTryItFreeDialog(true);
      if (analytics) logEvent(analytics, 'tryit_free_dialog_shown');
    } else {
      goToLogin();
    }
  };

  const handleDialogSelection = (type: 'resume' | 'interview') => {
    setShowTryItFreeDialog(false);
    if (analytics) logEvent(analytics, `tryit_free_selected_${type}`);
    router.push(type === 'resume' ? '/resume-information' : '/interview-ready');
  };

  const roleCards = [
    {
      title: 'Software Engineers & Developers',
      body: 'Highlight projects, impact, and tech stacks while practicing system design and behavioural questions aligned to engineering roles.',
      accent: 'from-indigo-500 to-violet-500',
      bg: 'bg-indigo-50/60',
    },
    {
      title: 'Data & Analytics Roles',
      body: 'Showcase metrics, dashboards, and analytical impact. Practice case-style questions and STAR answers for data-driven roles.',
      accent: 'from-sky-500 to-cyan-500',
      bg: 'bg-sky-50/60',
    },
    {
      title: 'Product & Marketing',
      body: 'Tell product stories with clear outcomes. Practice stakeholder, roadmap, and go-to-market questions with tailored AI feedback.',
      accent: 'from-violet-500 to-purple-500',
      bg: 'bg-violet-50/60',
    },
    {
      title: 'Students & Career Switchers',
      body: 'Turn academics, bootcamps, and side projects into a compelling narrative, then practice confidence-boosting interview sessions.',
      accent: 'from-emerald-500 to-teal-500',
      bg: 'bg-emerald-50/60',
    },
  ];

  const steps = [
    {
      num: '01',
      title: 'AI Resume Tailoring',
      body: 'Upload your resume and job description. Our AI instantly rewrites it with the right keywords and phrasing for that exact role.',
    },
    {
      num: '02',
      title: 'Role-Specific Questions',
      body: 'Your AI interviewer reads your resume and JD to generate realistic, targeted questions — just like a real recruiter would ask.',
    },
    {
      num: '03',
      title: 'Strategic Sample Answers',
      body: 'Receive structured sample answers using proven frameworks like STAR, calibrated to highlight your experience and impact.',
    },
    {
      num: '04',
      title: 'Practice & Refine',
      body: 'Run as many sessions as you need from any device. Each practice round sharpens your delivery and builds real confidence.',
    },
  ];

  const faqs = [
    {
      q: 'How does AIOffer.me improve my resume?',
      a: 'Our AI analyzes your uploaded resume alongside the job description you provide. It identifies missing keywords, skills, and phrasing improvements, then rewrites your resume so it aligns with what recruiters and ATS systems are looking for.',
    },
    {
      q: 'Can I generate tailored resumes for different job descriptions?',
      a: 'Yes! Upload multiple job descriptions and the AI instantly creates a customized resume for each one — saving hours of manual editing while improving your chances of getting noticed.',
    },
    {
      q: 'Will my resume be ATS-friendly?',
      a: 'Absolutely. Every tailored version is optimized for clarity, keyword balance, and proper formatting, helping your resume perform better in Applicant Tracking Systems used by most companies.',
    },
    {
      q: 'How does the AI mock interview feature work?',
      a: 'After analyzing your resume and target job description, our AI generates role-specific questions and evaluates your answers. It provides structured feedback and example responses to help you improve your delivery and confidence.',
    },
    {
      q: 'Can I practice for specific roles or industries?',
      a: 'Yes. Whether you\'re preparing for roles in software engineering, marketing, data analytics, design, or finance, our AI adapts interview questions and sample answers to match the tone and expectations of each industry.',
    },
    {
      q: 'What\'s the best way to use AIOffer.me for job preparation?',
      a: 'Start by tailoring your resume for your top job targets, then use the AI interview feature to practice those exact roles. This ensures your resume and interview answers stay fully aligned.',
    },
    {
      q: 'Do I need to pay to try it?',
      a: (
        <>
          You can try core features for free. For unlimited AI feedback, deeper tailoring, and advanced analytics, check the{' '}
          <button
            onClick={() => router.push('/pricing')}
            className="text-indigo-600 hover:underline font-medium"
          >
            Pro plan
          </button>
          .
        </>
      ),
    },
    {
      q: 'Is my data private and secure?',
      a: 'Yes. All resumes and job descriptions are processed securely and never shared with third parties. You can delete your data at any time.',
    },
  ];

  return (
    <>
      <Head>
        <title>AI Resume Builder & Mock Interview Coach for Job Seekers | AIOffer.me</title>
        <meta
          name="description"
          content="AIOffer.me is an AI resume builder and mock interview coach that tailors your resume to job descriptions and runs realistic AI-powered interviews for roles like software engineer, data analyst, marketer, and more."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://aioffer.me/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="AIOffer.me | AI Resume Builder & Interview Coach" />
        <meta
          property="og:description"
          content="Tailor your resume to any job, then practice realistic AI-powered mock interviews so your application and answers stay perfectly aligned."
        />
        <meta property="og:url" content="https://aioffer.me/" />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />
        <meta property="og:site_name" content="AIOffer.me" />
        <meta name="twitter:title" content="AIOffer.me | AI Resume Builder & Mock Interview Coach" />
        <meta
          name="twitter:description"
          content="Tailor your resume to any job and practice realistic AI-powered mock interviews so your application and answers stay perfectly aligned."
        />
        <script
          id="org-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'AIOffer.me',
              url: 'https://aioffer.me',
              logo: 'https://aioffer.me/AIOffer-me.png',
              contactPoint: {
                '@type': 'ContactPoint',
                email: 'support@olitech.org',
                contactType: 'Customer Support',
              },
            }),
          }}
        />
        <script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'AIOffer.me',
              url: 'https://aioffer.me',
              potentialAction: {
                '@type': 'SearchAction',
                target: 'https://aioffer.me/blog?q={search_term_string}',
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />
        <script
          id="software-app-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'AIOffer.me',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              url: 'https://aioffer.me',
              description:
                'AI-powered platform that tailors resumes to job descriptions and runs realistic mock interview coaching sessions.',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
                description: 'Free to start. Pro plans from $9.',
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          id="home-faq-schema"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.filter(f => typeof f.a === 'string').map((item) => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: { '@type': 'Answer', text: item.a as string },
              })),
            }),
          }}
        />
      </Head>

      <div className="bg-white min-h-screen flex flex-col">
        <main className="flex-grow">

          {/* ══ HERO ══ */}
          <section className="hero-bg relative overflow-hidden">
            {/* Dot grid overlay */}
            <div className="dot-grid absolute inset-0 opacity-40 pointer-events-none" />

            <div className="relative max-w-6xl mx-auto px-4 md:px-8 py-14 md:py-24">
              <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">

                {/* Left: text */}
                <div className="max-w-xl mx-auto md:mx-0 text-center md:text-left">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 bg-white border border-indigo-100 shadow-sm text-indigo-700 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-6 animate-fade-in-up">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse-dot" />
                    All-in-one AI career toolkit
                  </div>

                  <h1 className="text-4xl sm:text-5xl md:text-[3.25rem] font-extrabold leading-[1.1] tracking-tight text-slate-900 mb-5 animate-fade-in-up delay-100">
                    Land your{' '}
                    <span className="text-gradient">dream offer</span>
                    {' '}— powered by AI.
                  </h1>

                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 animate-fade-in-up delay-200">
                    Tailor your resume to every job description and rehearse realistic
                    AI-powered mock interviews for that exact role — so your application
                    and answers tell one clear, compelling story.
                  </p>

                  {/* CTAs */}
                  <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start mb-5 animate-fade-in-up delay-300">
                    {user ? (
                      <>
                        <button
                          onClick={goToInterview}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-7 rounded-full text-base transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2"
                        >
                          Start Mock Interview →
                        </button>
                        <button
                          onClick={goToResume}
                          className="bg-white hover:bg-slate-50 text-slate-800 font-semibold py-3 px-6 rounded-full text-base border border-slate-200 hover:border-slate-300 transition-all duration-200 shadow-sm"
                        >
                          Enhance My Resume
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={goToLogin}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-7 rounded-full text-base transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2"
                        >
                          Try It Free →
                        </button>
                        <button
                          onClick={() => router.push('/pricing')}
                          className="bg-white hover:bg-slate-50 text-slate-800 font-semibold py-3 px-6 rounded-full text-base border border-slate-200 hover:border-slate-300 transition-all duration-200 shadow-sm"
                        >
                          View Pricing
                        </button>
                      </>
                    )}
                  </div>

                  {/* Trust signals */}
                  <p className="text-xs text-slate-400 animate-fade-in-up delay-400">
                    No credit card required · ATS-friendly output · Built for real job descriptions
                  </p>

                  {/* Quick stats */}
                  <div className="flex items-center justify-center md:justify-start gap-6 mt-7 animate-fade-in-up delay-500">
                    {[
                      { value: '10k+', label: 'Interviews practiced' },
                      { value: 'ATS', label: 'Optimized resumes' },
                      { value: '100%', label: 'Role-specific feedback' },
                    ].map(({ value, label }) => (
                      <div key={label} className="text-center md:text-left">
                        <p className="text-lg font-bold text-slate-900">{value}</p>
                        <p className="text-xs text-slate-500">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: product mockup */}
                <div className="flex justify-center md:justify-end animate-scale-in delay-300">
                  <div className="w-full max-w-md">
                    {/* Card shell */}
                    <div className="bg-white rounded-2xl shadow-[0_8px_40px_rgba(79,70,229,0.12)] border border-indigo-100/80 overflow-hidden">
                      {/* Card header bar */}
                      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-white/40" />
                        <div className="w-2 h-2 rounded-full bg-white/40" />
                        <div className="w-2 h-2 rounded-full bg-white/40" />
                        <span className="ml-2 text-xs font-medium text-white/80">
                          AI Mock Interview — Sample Session
                        </span>
                      </div>

                      {/* Card body */}
                      <div className="p-5 space-y-4">
                        {/* Question */}
                        <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider bg-indigo-100 px-2 py-0.5 rounded-full">
                              Behavioural
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-slate-800 leading-snug">
                            &ldquo;Tell me about a time you had to learn something quickly for a project.&rdquo;
                          </p>
                          <p className="text-xs text-slate-500 mt-2">
                            Hint: Use the STAR framework. Focus on measurable impact.
                          </p>
                        </div>

                        {/* AI Feedback */}
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                          <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                            AI Feedback
                          </p>
                          <ul className="space-y-2">
                            {[
                              'Lead with a concrete metric or outcome',
                              'Keep your answer under 2 minutes',
                              'Connect the story directly to this role',
                            ].map((tip) => (
                              <li key={tip} className="flex items-start gap-2 text-xs text-slate-600">
                                <span className="mt-0.5 text-emerald-500 shrink-0">
                                  <CheckIcon />
                                </span>
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Sample answer teaser */}
                        <div className="rounded-xl p-4 bg-gradient-to-br from-violet-50 to-indigo-50 border border-violet-100">
                          <p className="text-xs font-bold text-violet-700 uppercase tracking-wider mb-2">
                            Sample Answer Preview
                          </p>
                          <p className="text-xs text-slate-600 italic leading-relaxed">
                            &ldquo;When I joined the team mid-sprint, I needed to learn the codebase in 48 hours…&rdquo;
                          </p>
                          <p className="text-xs text-violet-500 font-medium mt-2">
                            Full answer unlocked after sign-up →
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ══ HOW IT WORKS ══ */}
          <section className="bg-white py-20 border-t border-slate-100">
            <div className="max-w-6xl mx-auto px-4">
              <div className="text-center mb-14">
                <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-3">
                  How it works
                </p>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                  Four steps to interview-ready
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {steps.map((step, idx) => (
                  <div key={idx} className="relative group">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="text-3xl font-black text-indigo-100 select-none">
                        {step.num}
                      </span>
                      <div className="h-px flex-1 bg-indigo-100 lg:hidden" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{step.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ══ BUILT FOR YOUR ROLE ══ */}
          <section className="bg-slate-50 py-20 border-t border-slate-100">
            <div className="max-w-6xl mx-auto px-4">
              <div className="text-center mb-14">
                <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-3">
                  Built for your role
                </p>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                  Tailored to your industry
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto text-base leading-relaxed">
                  AIOffer.me adapts your resume language and interview questions to the skills,
                  tools, and outcomes recruiters expect in your target role.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {roleCards.map((role, idx) => (
                  <div
                    key={idx}
                    className={`${role.bg} rounded-2xl p-6 border border-white hover:shadow-md transition-shadow duration-200`}
                  >
                    <div className={`w-1 h-8 rounded-full bg-gradient-to-b ${role.accent} mb-4`} />
                    <h3 className="text-base md:text-lg font-bold text-slate-900 mb-2">
                      {role.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{role.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ══ VALUE STRIP ══ */}
          <section className="bg-slate-950 text-white py-20 relative overflow-hidden">
            {/* Subtle bg glow */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-5xl mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-4">
                    End-to-end job search support
                  </p>
                  <h2 className="text-3xl md:text-4xl font-extrabold leading-tight tracking-tight mb-6">
                    Everything you need to go from applicant to{' '}
                    <span className="text-indigo-400">offer.</span>
                  </h2>
                  <p className="text-slate-300 text-base leading-relaxed mb-8">
                    Whether you&apos;re applying to your first role, a FAANG-level position, or your
                    next leadership move — AIOffer.me enhances your resume and prepares you for
                    interviews, all in one place.
                  </p>
                  <button
                    onClick={handleTryItFreeClick}
                    className="bg-white text-slate-900 font-bold py-3 px-7 rounded-full text-base hover:bg-slate-100 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                  >
                    Try It Free →
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { title: 'ATS Optimization', desc: 'Every resume is engineered to pass automated screening.' },
                    { title: 'Role-Specific Prep', desc: 'Questions and answers calibrated to your exact target role.' },
                    { title: 'STAR Framework', desc: 'Structured answers that follow proven interview frameworks.' },
                    { title: 'Unlimited Practice', desc: 'Run as many interview sessions as you need, anytime.' },
                  ].map(({ title, desc }) => (
                    <div key={title} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/8 transition-colors">
                      <p className="text-sm font-semibold text-white mb-1">{title}</p>
                      <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ══ FAQ ══ */}
          <section id="faq" className="bg-white py-20 border-t border-slate-100">
            <div className="max-w-3xl mx-auto px-4">
              <div className="text-center mb-12">
                <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-3">
                  FAQ
                </p>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                  Frequently asked questions
                </h2>
              </div>

              <div className="divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-slate-50/50 px-6">
                {faqs.map((item, idx) => (
                  <FaqItem key={idx} q={item.q} a={item.a} />
                ))}
              </div>

              <p className="text-center text-sm text-slate-500 mt-8">
                Still have questions?{' '}
                <a
                  href="mailto:support@olitech.org"
                  className="text-indigo-600 font-medium hover:underline"
                >
                  Contact us
                </a>
              </p>
            </div>
          </section>
        </main>
      </div>

      {/* ══ "Try It Free" dialog ══ */}
      {showTryItFreeDialog && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm animate-scale-in">
            <h3 className="text-xl font-extrabold text-slate-900 mb-2 tracking-tight">
              What would you like to try?
            </h3>
            <p className="text-sm text-slate-500 mb-6">Choose a feature to get started.</p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => handleDialogSelection('interview')}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-full text-base transition-all duration-200 hover:shadow-md"
              >
                Mock Interview
              </button>
              <button
                onClick={() => handleDialogSelection('resume')}
                className="bg-white hover:bg-slate-50 text-slate-800 font-semibold py-3 px-6 rounded-full text-base border border-slate-200 hover:border-slate-300 transition-all duration-200"
              >
                AI Resume
              </button>
              <button
                onClick={() => setShowTryItFreeDialog(false)}
                className="text-sm text-slate-400 hover:text-slate-600 py-2 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HomePage;
