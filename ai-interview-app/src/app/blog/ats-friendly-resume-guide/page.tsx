'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, User } from '@firebase/auth';
import { auth } from '@/firebase';
import { analytics, logEvent } from '@/firebase';
import Head from 'next/head';
import { FaCheckCircle, FaRobot, FaFileAlt, FaLightbulb, FaChevronDown } from 'react-icons/fa';

const ATSResumeBlogPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (analytics) {
      logEvent(analytics, 'blog_view_ats_friendly_resume');
    }
  }, []);

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, (currentUser) => setUser(currentUser));
  }, []);

  const startWithAI = () => {
    if (analytics) {
      logEvent(analytics, 'cta_click_ai_job_market_blog');
    }
    if (user) {
      router.push('/ai-resume');
    } else {
      router.push('/login');
    }
  };

  return (
    <>
      <Head>
        {/* Core SEO */}
        <title>How to Make Your Resume ATS-Friendly (2025 Guide) | AIOffer.me</title>
        <meta
          name="description"
          content="Learn how to format, optimize, and structure your resume so it passes ATS filters and reaches real recruiters. Includes examples, tips, and AI tools to help you stand out."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://aioffer.me/blog/ats-friendly-resume-guide" />

        {/* Open Graph */}
        <meta property="og:type" content="article" />
        <meta property="og:title" content="How to Make Your Resume ATS-Friendly | AIOffer.me" />
        <meta
          property="og:description"
          content="A complete guide to formatting and optimizing your resume so it passes modern ATS systems and gets seen by recruiters."
        />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />
        <meta name="twitter:title" content="How to Make Your Resume ATS-Friendly | AIOffer.me" />
        <meta name="twitter:description" content="A complete guide to formatting and optimizing your resume so it passes modern ATS systems and gets seen by recruiters." />
        <meta property="og:url" content="https://aioffer.me/blog/ats-friendly-resume-guide" />

        {/* Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              headline: 'How to Make Your Resume ATS-Friendly (2025 Guide)',
              datePublished: '2025-01-15',
              dateModified: '2025-03-01',
              description:
                'Step-by-step guide to creating an ATS-friendly resume that passes applicant tracking system filters.',
              image: 'https://aioffer.me/AIOffer-me.png',
              author: {
                '@type': 'Organization',
                name: 'AIOffer.me',
              },
              mainEntityOfPage: 'https://aioffer.me/blog/ats-friendly-resume-guide',
            }),
          }}
        />

        {/* FAQ Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'What is an ATS-friendly resume?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'An ATS-friendly resume is a resume formatted so applicant tracking systems can correctly read your skills, experience, and keywords.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Does formatting matter for ATS?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'Yes. Complex layouts, columns, icons, and tables can confuse ATS software and cause your resume to be incorrectly parsed.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'How do I make my resume more ATS-friendly?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'Use standard headings, simple formatting, clear job titles, and incorporate keywords from the job description.',
                  },
                },
              ],
            }),
          }}
        />
      </Head>

      {/* Page Body */}
      <div className="bg-gradient-to-br from-indigo-50 via-sky-50 to-white min-h-screen flex flex-col">
        <header className="p-6">
          <h1 className="text-2xl font-bold text-gray-800" hidden>
            ATS-Friendly Resume Guide
          </h1>
        </header>

        {/* Hero */}
        <main className="flex-grow flex items-center justify-center px-4 py-10">
          <div className="max-w-4xl text-center">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-6">
              How to Make Your Resume ATS-Friendly (2025 Guide)
            </h1>
            <p className="text-lg text-slate-700 mb-8">
              97% of Fortune 500 companies use ATS software to filter resumes. If
              your resume isn&apos;t ATS-friendly, it may never reach a real recruiter.
              Here&apos;s what you need to know.
            </p>

            <button
              onClick={startWithAI}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-7 rounded-full text-lg transition duration-300"
            >
              Optimize My Resume with AI
            </button>
          </div>
        </main>

        {/* Article */}
        <section className="bg-white py-16">
          <div className="max-w-4xl mx-auto px-4">
            <article className="prose prose-lg max-w-none prose-headings:text-slate-900 prose-p:text-slate-700">

              <h2 className="text-3xl font-semibold tracking-tight mb-4">
                1. What Is an ATS and Why Does It Matter?
              </h2>
              <p>
                An Applicant Tracking System (ATS) scans resumes and extracts
                information like job titles, dates, skills, and keywords. If your
                resume is not formatted properly, the ATS may fail to read your
                content—meaning a recruiter never sees it.
              </p>

              <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4">
                2. The Must-Have Requirements for ATS-Friendly Formatting
              </h2>
              <p>To avoid parsing errors, follow these rules:</p>
              <ul>
                <li>Use simple formatting</li>
                <li>No text boxes, tables, columns, or decorative icons</li>
                <li>Stick to standard fonts like Arial, Calibri, Helvetica</li>
                <li>Use common headings like “Experience,” “Skills,” “Education”</li>
                <li>Save as PDF unless the employer requests otherwise</li>
              </ul>

              <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4">
                3. Keywords: The #1 Factor in ATS Filtering
              </h2>
              <p>
                ATS systems match your resume to the job description. If the job
                posting mentions “SQL,” “stakeholder communication,” or
                “JavaScript,” those terms should appear naturally in your resume.
              </p>

              <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4">
                4. Resume Sections ATS Systems Expect
              </h2>
              <ul>
                <li>Professional Summary</li>
                <li>Experience</li>
                <li>Skills</li>
                <li>Education</li>
                <li>Projects (optional)</li>
              </ul>

              <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4">
                5. How AIOffer.me Helps You Pass ATS Filters
              </h2>
              <ul>
                <li>Extracts keywords automatically</li>
                <li>Rewrites your resume with ATS-safe formatting</li>
                <li>Highlights missing skills from the job description</li>
                <li>Generates tailored bullet points</li>
              </ul>

              <div className="mt-10 flex flex-col items-center">
                <button
                  onClick={startWithAI}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-full text-lg transition duration-300"
                >
                  Make My Resume ATS-Safe
                </button>
                <p className="text-slate-500 text-sm mt-2">
                  Get more interviews by matching recruiter expectations.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Visual Section */}
        <section className="bg-gradient-to-r from-purple-100 to-blue-100 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
              Key ATS Features Employers Use
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <FaFileAlt className="text-4xl text-indigo-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold">Resume Parsing</h3>
                <p className="text-gray-600">ATS extracts titles, dates, and skills.</p>
              </div>
              <div className="text-center">
                <FaRobot className="text-4xl text-purple-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold">Keyword Matching</h3>
                <p className="text-gray-600">Your resume must match the job description.</p>
              </div>
              <div className="text-center">
                <FaCheckCircle className="text-4xl text-green-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold">Ranking Candidates</h3>
                <p className="text-gray-600">ATS assigns a “fit score” to each resume.</p>
              </div>
              <div className="text-center">
                <FaLightbulb className="text-4xl text-yellow-400 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold">Skill Extraction</h3>
                <p className="text-gray-600">AI identifies your technical strengths.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-16 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
              ATS Resume FAQ
            </h2>

            <div className="space-y-6">
              {[
                {
                  q: 'Do ATS systems read PDFs?',
                  a:
                    'Most modern ATS software can read PDFs, but some older systems struggle. AIOffer.me ensures your resume is fully ATS-compatible.',
                },
                {
                  q: 'Do graphics or icons break ATS?',
                  a:
                    'Yes. Many ATS tools cannot read icons, logos, or decorative elements.',
                },
                {
                  q: 'How many keywords should I include?',
                  a:
                    'Include all relevant skills mentioned in the job description—but only if you actually have the skill.',
                },
                {
                  q: 'Does ATS ranking affect interviews?',
                  a:
                    'Yes. Recruiters often review the top-ranked resumes first, so keyword alignment matters.',
                },
              ].map((item, i) => (
                <details key={i} className="group border-b pb-4">
                  <summary className="flex justify-between cursor-pointer text-lg font-medium text-gray-800 hover:text-indigo-600">
                    {item.q}
                    <FaChevronDown className="text-indigo-600 group-open:rotate-180 transition-transform" />
                  </summary>
                  <p className="mt-3 text-gray-600">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ATSResumeBlogPage;