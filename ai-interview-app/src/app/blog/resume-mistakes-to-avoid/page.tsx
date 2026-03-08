'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Head from 'next/head';
import { onAuthStateChanged, User } from '@firebase/auth';
import {
  FaExclamationTriangle,
  FaFileAlt,
  FaCheckCircle,
  FaUserTie,
  FaChevronDown,
} from 'react-icons/fa';

import { auth } from '@/firebase';
import { analytics, logEvent } from '@/firebase';

const ResumeMistakesBlogPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (analytics) {
      logEvent(analytics, 'blog_view_resume_mistakes');
    }
  }, []);

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, (currentUser) => setUser(currentUser));
  }, []);

  const fixResumeWithAI = () => {
    if (analytics) {
      logEvent(analytics, 'cta_click_resume_mistakes_blog');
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
        <title>
          10 Resume Mistakes That Cost You Interviews (And How to Fix Them) | AIOffer.me
        </title>
        <meta
          name="description"
          content="Avoid the resume mistakes that silently cost you interviews. Learn the 10 most common issues and how to fix them with clear examples and AI-powered optimisation."
        />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://aioffer.me/blog/resume-mistakes-to-avoid"
        />

        {/* Open Graph / Twitter */}
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="10 Resume Mistakes That Cost You Interviews (And How to Fix Them) | AIOffer.me"
        />
        <meta
          property="og:description"
          content="The most common resume mistakes—and how to fix them so you can get more interviews, not more rejections."
        />
        <meta
          property="og:url"
          content="https://aioffer.me/blog/resume-mistakes-to-avoid"
        />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />
        <meta name="twitter:title" content="10 Resume Mistakes That Cost You Interviews (And How to Fix Them) | AIOffer.me" />
        <meta name="twitter:description" content="The most common resume mistakes—and how to fix them so you can get more interviews, not more rejections." />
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

        {/* Structured Data: BlogPosting */}
        <script
          id="resume-mistakes-blogpost-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              headline:
                '10 Resume Mistakes That Cost You Interviews (And How to Fix Them)',
              datePublished: '2025-02-25',
              dateModified: '2025-03-01',
              description:
                'A practical guide to the most common resume mistakes and how to fix them with clear examples and AI optimisation.',
              image: 'https://aioffer.me/AIOffer-me.png',
              author: {
                '@type': 'Organization',
                name: 'AIOffer.me',
              },
              publisher: {
                '@type': 'Organization',
                name: 'AIOffer.me',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://aioffer.me/AIOffer-me.png',
                },
              },
              mainEntityOfPage:
                'https://aioffer.me/blog/resume-mistakes-to-avoid',
            }),
          }}
        />

        {/* Structured Data: FAQPage */}
        <script
          id="resume-mistakes-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              url: 'https://aioffer.me/blog/resume-mistakes-to-avoid',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'What are the most common resume mistakes?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'Common mistakes include generic summaries, lack of measurable impact, poor formatting, irrelevant details, inconsistent dates, and not tailoring the resume to the job description.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Can a few small resume mistakes really cost me interviews?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'Yes. Recruiters skim resumes very quickly. If your resume looks confusing, irrelevant, or low-effort, they may move on—even if you are qualified.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'How can I quickly fix my resume?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'Focus on clarity, measurable achievements, and alignment with the job description. Tools like AIOffer.me can help you optimise wording, highlight impact, and ensure ATS-friendly structure.',
                  },
                },
              ],
            }),
          }}
        />
      </Head>

      <div className="bg-gradient-to-br from-indigo-50 via-sky-50 to-white min-h-screen flex flex-col">
        {/* Header (hidden title for SEO) */}
        <header className="p-6">
          <h1 className="text-3xl font-bold text-slate-900" hidden>
            10 Resume Mistakes That Cost You Interviews (And How to Fix Them)
          </h1>
        </header>

        {/* Hero / Intro */}
        <main className="flex-grow flex items-center justify-center px-4 py-8">
          <div className="max-w-4xl text-center">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-6">
              10 Resume Mistakes That Cost You Interviews (And How to Fix Them)
            </h1>
            <p className="text-lg text-slate-700 mb-8">
              Your resume might be strong—but small mistakes can quietly block you
              from getting interviews. Here are the biggest issues recruiters see
              every day, plus practical fixes you can apply right now.
            </p>
            <button
              onClick={fixResumeWithAI}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-full text-lg transition duration-300"
            >
              Fix My Resume With AI
            </button>
          </div>
        </main>

        {/* Blog Article Section */}
        <section className="bg-white py-16">
          <div className="max-w-4xl mx-auto px-4">
            <article className="prose max-w-none prose-lg prose-headings:text-slate-900 prose-p:text-slate-700">
              <h2 className="text-3xl font-semibold mb-6">
                1. Using a Generic Resume for Every Job
              </h2>
              <p>
                Recruiters can instantly tell when a resume hasn&apos;t been tailored.
                If your resume looks like it could be sent to any company, it
                probably won&apos;t stand out at <em>this</em> company.
              </p>
              <p>
                <strong>Fix:</strong> Mirror the language of the job description,
                highlight the most relevant projects, and move role-specific
                experience higher on the page.
              </p>

              <h2 className="text-3xl font-semibold mb-6 mt-10">
                2. No Clear Summary at the Top
              </h2>
              <p>
                A resume that dives straight into experience without a short summary
                forces recruiters to guess who you are. Many won&apos;t bother.
              </p>
              <p>
                <strong>Fix:</strong> Add a 2–3 line summary that clearly states your
                role, key skills, and what you bring to the table.
              </p>

              <h2 className="text-3xl font-semibold mb-6 mt-10">
                3. Only Listing Responsibilities, Not Impact
              </h2>
              <p>
                Bullet points like “Responsible for dashboards” or “Worked on
                campaigns” are vague. They don&apos;t show what changed because you
                were there.
              </p>
              <p>
                <strong>Fix:</strong> Use metrics and outcomes where possible. For
                example: “Built a reporting dashboard that reduced weekly reporting
                time by 6 hours.”
              </p>

              <h2 className="text-3xl font-semibold mb-6 mt-10">
                4. Overcomplicating the Design
              </h2>
              <p>
                Fancy templates, heavy graphics, and multi-column layouts can break
                when parsed by ATS systems—and make it harder for humans to skim.
              </p>
              <p>
                <strong>Fix:</strong> Keep the design clean, consistent, and
                skimmable. Use clear headings, simple fonts, and enough white space.
              </p>

              <h2 className="text-3xl font-semibold mb-6 mt-10">
                5. Hiding Important Keywords
              </h2>
              <p>
                If your resume doesn&apos;t contain the key skills listed in the job
                description, AI screeners and ATS tools may downgrade or filter it
                out—no matter how strong you really are.
              </p>
              <p>
                <strong>Fix:</strong> Read the job description carefully and weave
                relevant keywords naturally into your skills, summary, and experience
                sections.
              </p>

              <h2 className="text-3xl font-semibold mb-6 mt-10">
                6. Irrelevant or Outdated Content
              </h2>
              <p>
                Long sections about very old jobs, school projects from 10 years ago,
                or unrelated experience can distract from what matters now.
              </p>
              <p>
                <strong>Fix:</strong> Prioritise the last 5–10 years of experience
                and anything directly relevant to the role. It&apos;s okay to trim
                older roles down to one or two lines.
              </p>

              <h2 className="text-3xl font-semibold mb-6 mt-10">
                7. Unclear Role Titles or Career Story
              </h2>
              <p>
                If your job titles are inconsistent or your career path doesn&apos;t
                make sense at a glance, recruiters might get confused and move on.
              </p>
              <p>
                <strong>Fix:</strong> Use standard, recognisable titles when
                possible, and make sure your progression tells a clear story of
                growth or specialisation.
              </p>

              <h2 className="text-3xl font-semibold mb-6 mt-10">
                8. Typos, Grammar Errors, and Formatting Issues
              </h2>
              <p>
                Small errors can signal carelessness—especially in roles that value
                communication or attention to detail.
              </p>
              <p>
                <strong>Fix:</strong> Run a spell-check, read your resume out loud,
                and if possible, have someone else review it or use AI tools to help
                polish the wording.
              </p>

              <h2 className="text-3xl font-semibold mb-6 mt-10">
                9. No Evidence of Skills Listed
              </h2>
              <p>
                A long skills section with no supporting evidence in your experience
                can feel inflated or untrustworthy.
              </p>
              <p>
                <strong>Fix:</strong> Make sure the skills you list show up in your
                bullet points, project descriptions, and achievements.
              </p>

              <h2 className="text-3xl font-semibold mb-6 mt-10">
                10. Not Matching the Role Level
              </h2>
              <p>
                A resume aimed at “Senior” roles that only shows execution work—or a
                “Junior” resume that tries to sell executive-level strategy—can feel
                misaligned.
              </p>
              <p>
                <strong>Fix:</strong> Align your resume with the level you&apos;re
                applying for: execution focus for junior roles, ownership and
                outcomes for senior roles.
              </p>

              <h2 className="text-3xl font-semibold mb-6 mt-10">
                How AIOffer.me Helps You Fix These Mistakes Faster
              </h2>
              <p>
                Instead of rewriting everything from scratch, you can use AIOffer.me
                to:
              </p>
              <ul className="list-disc pl-6">
                <li>Analyse your resume against a job description</li>
                <li>Suggest clearer, impact-focused bullet points</li>
                <li>Highlight missing keywords and skills</li>
                <li>Generate tailored versions for multiple roles</li>
              </ul>
              <p>
                It&apos;s still your experience—but presented in a way that recruiters
                and AI screeners can understand quickly.
              </p>

              <div className="mt-10 flex flex-col items-center">
                <button
                  onClick={fixResumeWithAI}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-full text-lg transition duration-300 mb-3"
                >
                  Fix My Resume With AI
                </button>
                <p className="text-slate-500 text-sm">
                  Upload your resume and target job to get a clearer, more impactful,
                  interview-winning version.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Supporting Section: Visual cards about resume optimisation */}
        <section className="bg-gradient-to-r from-purple-100 to-blue-100 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-slate-800 mb-12">
              Make Your Resume Clear, Relevant, and Interview-Ready
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <FaFileAlt className="text-4xl text-indigo-600 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-slate-800 mb-2">
                  Clean Structure
                </h3>
                <p className="text-slate-600 text-sm">
                  Simple, ATS-friendly formatting that recruiters can skim in seconds.
                </p>
              </div>
              <div className="text-center">
                <FaCheckCircle className="text-4xl text-emerald-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-slate-800 mb-2">
                  Impact-Focused
                </h3>
                <p className="text-slate-600 text-sm">
                  Bullet points that highlight outcomes, not just responsibilities.
                </p>
              </div>
              <div className="text-center">
                <FaUserTie className="text-4xl text-purple-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-slate-800 mb-2">
                  Role-Aligned
                </h3>
                <p className="text-slate-600 text-sm">
                  Tailored language that matches the level and expectations of your target role.
                </p>
              </div>
              <div className="text-center">
                <FaExclamationTriangle className="text-4xl text-amber-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-slate-800 mb-2">
                  Fewer Mistakes
                </h3>
                <p className="text-slate-600 text-sm">
                  Catch common issues before recruiters do—with AI-assisted review.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-white py-16 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
              Resume Mistakes FAQ
            </h2>
            <div className="space-y-6 text-left">
              {[
                {
                  q: 'Is it okay to use AI to improve my resume?',
                  a:
                    'Yes—as long as the content remains accurate and reflects your real experience. Many employers now expect candidates to use modern tools.',
                },
                {
                  q: 'How long should my resume be?',
                  a:
                    'For most roles, 1–2 pages is ideal. Focus on relevance and clarity rather than squeezing in everything you have ever done.',
                },
                {
                  q: 'Should I always tailor my resume?',
                  a:
                    'If the role truly matters to you, yes. Even small tweaks for keywords, ordering, and emphasis can significantly improve your chances.',
                },
                {
                  q: 'How does AIOffer.me help with resume mistakes?',
                  a:
                    'AIOffer.me compares your resume to the job description, flags gaps, and suggests clearer, impact-driven language while keeping your voice and experience.',
                },
              ].map((item, index) => (
                <details
                  key={index}
                  className="group border-b border-gray-200 pb-4 transition duration-300"
                >
                  <summary className="flex justify-between items-center cursor-pointer text-lg font-medium text-gray-800 hover:text-indigo-600 transition-colors">
                    {item.q}
                    <FaChevronDown className="text-indigo-600 transform transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <p className="text-gray-600 mt-3 leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ResumeMistakesBlogPage;