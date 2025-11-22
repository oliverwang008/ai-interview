'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  FaRobot,
  FaCheckCircle,
  FaUsers,
  FaLightbulb,
  FaFileAlt,
  FaChevronDown,
} from 'react-icons/fa';
import { onAuthStateChanged, User } from '@firebase/auth';
import { auth } from '@/firebase';
import { analytics, logEvent } from '@/firebase';
import Head from 'next/head';

const HomePage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [showTryItFreeDialog, setShowTryItFreeDialog] = useState(false);

  useEffect(() => {
    if (analytics) {
      logEvent(analytics, 'homepage_view');
    }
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
    if (analytics) {
      logEvent(analytics, 'home_enhance_resume');
    }
    router.push('/resume-information');
  };

  const goToInterview = () => {
    if (analytics) {
      logEvent(analytics, 'home_mock_interview');
    }
    router.push('/interview-ready');
  };

  const goToLogin = () => {
    if (analytics) {
      logEvent(analytics, 'tryit_login');
    }
    router.push('/login');
  };

  const handleTryItFreeClick = () => {
    if (user) {
      setShowTryItFreeDialog(true);
      if (analytics) {
        logEvent(analytics, 'tryit_free_dialog_shown');
      }
    } else {
      goToLogin();
    }
  };

  const handleDialogSelection = (type: 'resume' | 'interview') => {
    setShowTryItFreeDialog(false);
    if (analytics) {
      logEvent(analytics, `tryit_free_selected_${type}`);
    }
    if (type === 'resume') {
      router.push('/resume-information');
    } else {
      router.push('/interview-ready');
    }
  };

  const roleCards = [
    {
      title: 'Software Engineers & Developers',
      body: 'Highlight projects, impact, and tech stacks while practicing system design and behavioural questions aligned to engineering roles.',
    },
    {
      title: 'Data & Analytics Roles',
      body: 'Showcase metrics, dashboards, and analytical impact. Practice case-style questions and STAR answers for data-driven roles.',
    },
    {
      title: 'Product & Marketing',
      body: 'Tell product stories with clear outcomes. Practice stakeholder, roadmap, and go-to-market questions with tailored AI feedback.',
    },
    {
      title: 'Students & Career Switchers',
      body: 'Turn academics, bootcamps, and side projects into a compelling narrative, then practice confidence-boosting interview sessions.',
    },
  ];

  return (
    <>
      <Head>
        {/* Core SEO */}
        <title>
          AI Resume Builder & Mock Interview Coach for Job Seekers | AIOffer.me
        </title>
        <meta
          name="description"
          content="AIOffer.me is an AI resume builder and mock interview coach that tailors your resume to job descriptions and runs realistic AI-powered interviews for roles like software engineer, data analyst, marketer, and more."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://aioffer.me/" />

        {/* Social (Open Graph / Twitter) */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="AIOffer.me | AI Resume Builder & Interview Coach"
        />
        <meta
          property="og:description"
          content="Tailor your resume to any job, then practice realistic AI-powered mock interviews so your application and answers stay perfectly aligned."
        />
        <meta property="og:url" content="https://aioffer.me/" />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />
        <meta property="og:site_name" content="AIOffer.me" />

        {/* Structured Data: Organization */}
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
            }),
          }}
        />

        {/* FAQ JSON-LD */}
        <script
          type="application/ld+json"
          id="home-faq-schema"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'How does AIOffer.me improve my resume?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'AIOffer.me analyzes your resume and job description to identify missing keywords and improve phrasing, tailoring your resume to align with recruiter and ATS expectations.',
                  },
                },
                {
                  '@type': 'Question',
                  name:
                    'Can I generate tailored resumes for different job descriptions?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. Upload multiple job descriptions and AIOffer.me will instantly create optimized versions for each one, saving time and increasing relevance.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Will my resume be ATS-friendly?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. All resumes are structured for readability and keyword alignment to perform better in Applicant Tracking Systems.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'How does the AI mock interview feature work?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'After analyzing your resume and target job, the AI generates personalized questions and gives real-time feedback and sample answers.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Can I practice for specific roles or industries?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. The AI tailors interview questions and answers to match the language and expectations of your target industry or role.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'What’s the best way to use AIOffer.me for job preparation?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Tailor your resume for your target role first, then use the AI interview feature to practice questions for that same role, ensuring your resume and answers stay consistent.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Do I need to pay to try it?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'You can start for free. The Pro plan unlocks unlimited feedback, advanced tailoring, and additional insights.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Is my data private and secure?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. Your files are encrypted and never shared. You can delete your resume and job data anytime.',
                  },
                },
              ],
            }),
          }}
        />
      </Head>

      {/* PAGE WRAPPER */}
      <div className="bg-white min-h-screen flex flex-col">
        {/* HERO */}
        <main className="flex-grow">
          <section className="bg-gradient-to-b from-indigo-50 via-sky-50 to-white">
            <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 md:py-20">
              <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Left: text */}
                <div className="max-w-xl mx-auto text-center md:text-left">
                  <p className="inline-flex items-center justify-center md:justify-start text-sm md:text-base font-medium text-indigo-700 bg-indigo-50 px-3.5 py-1.5 rounded-full mb-5">
                    🎯 All-in-one AI resume & interview coach
                  </p>

                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-slate-900 mb-5">
                    Get your dream offer — powered by AI.
                  </h1>

                  <p className="text-base sm:text-lg md:text-xl text-slate-600 mb-8">
                    Tailor your resume to every job description and rehearse realistic
                    AI-powered mock interviews for that exact role — so your
                    application and answers tell one clear, compelling story.
                  </p>

                  {user ? (
                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                      <button
                        onClick={goToInterview}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-7 rounded-full text-base md:text-lg 
                          transition duration-300 shadow-sm w-full sm:w-auto 
                          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2"
                      >
                        Start Mock Interview
                      </button>
                      <button
                        onClick={goToResume}
                        className="bg-white hover:bg-gray-50 text-indigo-700 font-semibold py-3 px-6 rounded-full text-base md:text-lg border border-indigo-200 transition duration-300 w-full sm:w-auto"
                      >
                        Enhance My Resume
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                      <button
                        onClick={goToLogin}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-7 rounded-full text-base md:text-lg 
                          transition duration-300 shadow-sm w-full sm:w-auto 
                          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2"
                      >
                        Try It Free
                      </button>
                      <button
                        onClick={() => router.push('/pricing')}
                        className="bg-white hover:bg-gray-50 text-indigo-700 font-semibold py-3 px-6 rounded-full text-base md:text-lg border border-indigo-200 transition duration-300 w-full sm:w-auto"
                      >
                        View Pricing
                      </button>
                    </div>
                  )}

                  <p className="mt-4 text-xs md:text-sm text-slate-500">
                    No credit card needed · Built for real job descriptions · ATS-friendly output
                  </p>
                </div>

                {/* Right: simple product mock card */}
                <div className="flex justify-center md:justify-end mt-10 md:mt-0">
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-5 md:p-6 w-full max-w-md">
                    <p className="text-xs font-medium text-slate-500 mb-2">
                      Sample AI mock interview
                    </p>
                    <div className="space-y-4">
                      <div className="bg-indigo-50/80 rounded-xl p-4">
                        <p className="text-xs font-semibold text-indigo-700 mb-1">
                          Question · Behavioural
                        </p>
                        <p className="text-sm font-medium text-slate-900 mb-2">
                          “Tell me about a time you had to learn something quickly for a project.”
                        </p>
                        <p className="text-xs text-slate-700">
                          Hint: Use the STAR framework. Focus on impact, not just tasks.
                        </p>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-4 text-xs text-slate-700">
                        <p className="font-semibold mb-2">AI feedback highlights</p>
                        <ul className="space-y-1 list-disc list-inside">
                          <li>Mention a concrete metric or outcome</li>
                          <li>Keep your answer under 2 minutes</li>
                          <li>Link the story back to this role</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* HOW IT WORKS */}
          <section className="bg-white py-16">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-3xl font-semibold text-center text-slate-900 mb-12 tracking-tight">
                How AIOffer.me Works
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <FaFileAlt className="text-4xl text-indigo-500 mb-4 mx-auto" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    AI Resume Tailoring
                  </h3>
                  <p className="text-sm text-slate-600">
                    Upload your resume and job descriptions to instantly receive
                    optimized, ATS-friendly versions targeted to each role.
                  </p>
                </div>
                <div className="text-center">
                  <FaRobot className="text-4xl text-indigo-500 mb-4 mx-auto" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    Your Exclusive AI Interviewer
                  </h3>
                  <p className="text-sm text-slate-600">
                    Our AI interviewer reads your resume and JD to generate
                    realistic, role-specific questions for your next interview.
                  </p>
                </div>
                <div className="text-center">
                  <FaCheckCircle className="text-4xl text-emerald-500 mb-4 mx-auto" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    Strategic Sample Answers
                  </h3>
                  <p className="text-sm text-slate-600">
                    Get structured sample answers that follow proven frameworks
                    like STAR and highlight your impact clearly.
                  </p>
                </div>
                <div className="text-center">
                  <FaUsers className="text-4xl text-indigo-500 mb-4 mx-auto" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    Real-Feel Interview Practice
                  </h3>
                  <p className="text-sm text-slate-600">
                    Practice as if you&apos;re in a real interview, at your own
                    pace, from any device — and refine your story with every run.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* BUILT FOR YOUR ROLE */}
          <section className="bg-gray-50 py-16 border-t border-gray-200">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-3xl font-semibold text-center text-slate-900 mb-4 tracking-tight">
                Built for Your Role
              </h2>
            <p className="text-center text-slate-600 mb-10 max-w-3xl mx-auto text-sm md:text-base">
                AIOffer.me isn&apos;t just generic AI. It tailors your resume
                language and interview questions to the skills, tools, and
                outcomes recruiters expect in your target roles.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {roleCards.map((role, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
                  >
                    <h3 className="text-lg md:text-xl font-semibold text-slate-900 mb-2">
                      {role.title}
                    </h3>
                    <p className="text-sm md:text-base text-slate-700">
                      {role.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* VALUE PROP STRIP */}
          <section className="bg-slate-900 text-white py-16">
            <div className="max-w-6xl mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-semibold mb-6 tracking-tight">
                    End-to-End Support for Your Job Hunt
                  </h2>
                  <p className="text-lg text-slate-200 mb-8">
                    Whether you&apos;re applying for your first job, a FAANG-level
                    role, or your next leadership move, AIOffer.me enhances your
                    resume and prepares you for interviews — all in one place.
                  </p>
                  <button
                    onClick={handleTryItFreeClick}
                    className="bg-white text-slate-900 font-semibold py-3 px-6 rounded-full text-lg hover:bg-slate-100 transition duration-300"
                  >
                    Try It Free
                  </button>
                </div>
                <div className="flex justify-center">
                  <FaLightbulb className="text-8xl text-indigo-300" />
                </div>
              </div>
            </div>
          </section>

          {/* TRY IT DIALOG */}
          {showTryItFreeDialog && (
            <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white p-8 rounded-lg shadow-xl text-center max-w-sm mx-4">
                <h3 className="text-2xl font-bold text-slate-900 mb-6 tracking-tight">
                  What would you like to try?
                </h3>
                <div className="flex flex-col gap-4">
                  <button
                    onClick={() => handleDialogSelection('interview')}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-full text-lg transition duration-300"
                  >
                    Mock Interview
                  </button>
                  <button
                    onClick={() => handleDialogSelection('resume')}
                    className="bg-white hover:bg-gray-50 text-indigo-700 font-semibold py-3 px-6 rounded-full text-lg border border-indigo-200 transition duration-300"
                  >
                    AI Resume
                  </button>
                  <button
                    onClick={() => setShowTryItFreeDialog(false)}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded-full text-md transition duration-300 mt-4"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* FAQ SECTION */}
          <section
            id="faq"
            className="bg-white py-16 border-t border-gray-200"
          >
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-3xl font-semibold text-center text-slate-900 mb-12 tracking-tight">
                Frequently Asked Questions
              </h2>

              <div className="space-y-6 text-left">
                {[
                  {
                    q: 'How does AIOffer.me improve my resume?',
                    a:
                      'Our AI analyzes your uploaded resume and compares it with job descriptions you provide. It identifies missing keywords, skills, and phrasing improvements, then rewrites and tailors your resume so it aligns with what recruiters and ATS systems are looking for.',
                  },
                  {
                    q: 'Can I generate tailored resumes for different job descriptions?',
                    a:
                      'Yes! You can upload multiple job descriptions and the AI will instantly create a customized resume for each one — saving hours of manual editing while improving your chances of getting noticed.',
                  },
                  {
                    q: 'Will my resume be ATS-friendly?',
                    a:
                      'Absolutely. Every tailored version is optimized for clarity, keyword balance, and proper formatting, helping your resume perform better in Applicant Tracking Systems used by most companies.',
                  },
                  {
                    q: 'How does the AI mock interview feature work?',
                    a:
                      'After analyzing your resume and target job description, our AI interviewer generates role-specific questions and evaluates your answers. It provides structured feedback and example responses to help you improve your delivery and confidence.',
                  },
                  {
                    q: 'Can I practice for specific roles or industries?',
                    a:
                      'Yes. Whether you’re preparing for roles in software engineering, marketing, data analytics, design, or finance, our AI adapts interview questions and sample answers to match the tone and expectations of each industry.',
                  },
                  {
                    q: 'What’s the best way to use AIOffer.me for job preparation?',
                    a:
                      'Start by tailoring your resume for your top job targets, then use the AI interview feature to practice those exact roles. This ensures your resume and interview answers stay fully aligned.',
                  },
                  {
                    q: 'Do I need to pay to try it?',
                    a: (
                      <>
                        You can try core features for free. For unlimited AI
                        feedback, deeper tailoring, and advanced analytics, check
                        the{' '}
                        <span
                          onClick={() => router.push('/pricing')}
                          className="text-indigo-600 hover:underline cursor-pointer"
                        >
                          Pro plan
                        </span>
                        .
                      </>
                    ),
                  },
                  {
                    q: 'Is my data private and secure?',
                    a:
                      'Yes. All resumes and job descriptions are processed securely and never shared with third parties. You can delete your data at any time.',
                  },
                ].map((item, idx) => (
                  <details
                    key={idx}
                    className="group border-b border-gray-200 pb-4 transition-colors duration-300"
                  >
                    <summary className="flex justify-between items-center cursor-pointer text-lg font-medium text-slate-900 hover:text-indigo-600">
                      {item.q}
                      <FaChevronDown className="text-indigo-600 transform transition-transform duration-300 group-open:rotate-180" />
                    </summary>
                    <div className="text-slate-600 mt-3 leading-relaxed">
                      {item.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default HomePage;