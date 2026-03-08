'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, User } from '@firebase/auth';
import { auth } from '@/firebase';
import { analytics, logEvent } from '@/firebase';
import Head from 'next/head';
import {
  FaRobot,
  FaMicrophone,
  FaLightbulb,
  FaCheckCircle,
  FaChevronDown
} from 'react-icons/fa';

const AIInterviewTrendsBlogPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (analytics) logEvent(analytics, 'blog_view_ai_interview_trends');
  }, []);

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, setUser);
  }, []);

  const goStartInterview = () => {
    if (analytics) {
      logEvent(analytics, 'cta_click_ai_job_market_blog');
    }
    if (user) {
      router.push('/interview-ready');
    } else {
      router.push('/login');
    }
  };

  return (
    <>
      <Head>
        <title>How AI Is Changing Job Interviews (2025 Trends) | AIOffer.me</title>
        <meta
          name="description"
          content="AI is rewriting job interviews—from automated screening to AI-generated questions. Learn the biggest trends and how to prepare for AI-powered interviews in 2025."
        />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://aioffer.me/blog/how-ai-is-changing-job-interviews"
        />

        {/* Open Graph */}
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="How AI Is Changing Job Interviews (2025 Trends)"
        />
        <meta
          property="og:description"
          content="Explore how artificial intelligence is transforming the interview process and what job seekers need to know to stand out."
        />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />
        <meta name="twitter:title" content="How AI Is Changing Job Interviews (2025 Trends)" />
        <meta name="twitter:description" content="Explore how artificial intelligence is transforming the interview process and what job seekers need to know to stand out." />

        {/* BlogPosting Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              headline: 'How AI Is Changing Job Interviews (2025 Trends)',
              datePublished: '2025-02-05',
              dateModified: '2025-03-01',
              image: 'https://aioffer.me/AIOffer-me.png',
              description:
                'AI interviewing is becoming standard. This guide covers trends, examples, and how job seekers can prepare for AI-powered interviews.',
              author: {
                '@type': 'Organization',
                name: 'AIOffer.me'
              },
              mainEntityOfPage:
                'https://aioffer.me/blog/how-ai-is-changing-job-interviews'
            })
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
                  name: 'Do companies actually use AI in interviews?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'Yes. Many employers use AI to generate questions, evaluate responses, and analyse candidate fit.'
                  }
                },
                {
                  '@type': 'Question',
                  name: 'Can AI reject me before a human sees my application?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'Yes. Automated interview systems and ATS tools may filter candidates before a human recruiter reviews the results.'
                  }
                },
                {
                  '@type': 'Question',
                  name: 'How do I prepare for an AI interview?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'Practice structured answers (STAR), rehearse common questions, and ensure clarity and conciseness. Tools like AIOffer.me simulate AI-style questioning.'
                  }
                }
              ]
            })
          }}
        />
      </Head>

      <div className="bg-gradient-to-br from-indigo-50 via-sky-50 to-white min-h-screen flex flex-col">
        {/* HERO SECTION */}
        <main className="flex-grow flex items-center justify-center px-4 py-10">
          <div className="max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-6">
              How AI Is Changing Job Interviews (2025 Trends)
            </h1>
            <p className="text-lg text-slate-700 mb-8">
              From AI-generated questions to fully automated evaluations, job
              interviews are transforming fast. Here&apos;s what you need to know—and
              how to prepare.
            </p>

            <button
              onClick={goStartInterview}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-7 rounded-full text-lg transition duration-300"
            >
              Practice an AI Mock Interview
            </button>
          </div>
        </main>

        {/* ARTICLE */}
        <section className="bg-white py-16">
          <div className="max-w-4xl mx-auto px-4">
            <article className="prose prose-lg max-w-none prose-headings:text-slate-900 prose-p:text-slate-700">
              <h2 className="text-3xl font-semibold tracking-tight mb-4">
                1. AI Is Now Involved in Every Stage of Interviewing
              </h2>
              <p>
                Companies now use AI not just for resume screening, but also for
                generating interview questions, structuring conversations, and even
                evaluating candidate responses. In 2025, it&apos;s becoming increasingly
                normal for candidates to face AI-driven stages before ever speaking
                to a human.
              </p>

              <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4">
                2. AI-Generated Interview Questions Are Becoming Standard
              </h2>
              <p>
                Many hiring platforms now create tailored questions based on your
                resume, skills, and the job description. This means:
              </p>
              <ul>
                <li>More consistent interview experiences</li>
                <li>Role-specific behavioural questions</li>
                <li>Automatic relevance checks</li>
              </ul>

              <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4">
                3. AI Evaluation Is Changing What Recruiters Look For
              </h2>
              <p>AI systems often analyse:</p>
              <ul>
                <li>Clarity of communication</li>
                <li>Behavioural structure (STAR)</li>
                <li>Keywords matching job requirements</li>
                <li>Confidence and pacing</li>
              </ul>
              <p>
                This means candidates who ramble or provide vague answers may score
                lower—even if they are qualified.
              </p>

              <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4">
                4. Video Interviews Are Being Analysed Automatically
              </h2>
              <p>Some employers use AI to evaluate video responses for:</p>
              <ul>
                <li>Speech clarity</li>
                <li>Keyword alignment</li>
                <li>Enthusiasm or tone</li>
                <li>Consistency with resume</li>
              </ul>
              <p>
                While controversial, it&apos;s becoming more common in high-volume
                hiring.
              </p>

              <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4">
                5. AI Is Not Replacing Recruiters—But It&apos;s Reshaping Their Job
              </h2>
              <p>
                Recruiters are increasingly using AI as a decision-support tool to
                rank candidates and highlight potential fits. Humans still make the
                final call—but they often see the top-ranked profiles first.
              </p>

              <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4">
                6. How Candidates Can Prepare for AI-Powered Interviews
              </h2>
              <p>
                Success in AI interviews requires clarity, structure, and alignment
                with the job description. You can prepare by:
              </p>
              <ul>
                <li>Practising STAR interview responses</li>
                <li>Using mock interview tools</li>
                <li>Reviewing keywords from the job posting</li>
                <li>Keeping answers concise</li>
              </ul>

              <div className="mt-10 flex flex-col items-center">
                <button
                  onClick={goStartInterview}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-full text-lg transition duration-300 mb-2"
                >
                  Try an AI Mock Interview
                </button>
                <p className="text-slate-500 text-sm">
                  Prepare with the same style of AI that companies use.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* VISUAL SECTION */}
        <section className="bg-gradient-to-r from-purple-100 to-blue-100 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12 tracking-tight">
              How Companies Use AI in Interviews
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <FaRobot className="text-4xl text-indigo-600 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold">AI Question Generation</h3>
                <p className="text-gray-600">
                  Interview prompts tailored to the job.
                </p>
              </div>

              <div className="text-center">
                <FaMicrophone className="text-4xl text-purple-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold">Voice / Video Analysis</h3>
                <p className="text-gray-600">Clarity and structure are evaluated.</p>
              </div>

              <div className="text-center">
                <FaCheckCircle className="text-4xl text-green-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold">AI Scoring</h3>
                <p className="text-gray-600">
                  Answers graded against job expectations.
                </p>
              </div>

              <div className="text-center">
                <FaLightbulb className="text-4xl text-yellow-400 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold">Candidate Insights</h3>
                <p className="text-gray-600">
                  Recruiters get summaries and recommendations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-16 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12 tracking-tight">
              AI Interview FAQ
            </h2>

            <div className="space-y-6">
              {[
                {
                  q: 'Is AI interview analysis always accurate?',
                  a:
                    'No. AI can misinterpret tone or phrasing, which is why humans still make the final decision.'
                },
                {
                  q: 'Can I fail an AI interview?',
                  a:
                    'Yes. Poor structure, unclear answers, or missing keywords can lower your score.'
                },
                {
                  q: 'How do I improve my performance in AI interviews?',
                  a:
                    'Practise role-specific questions, keep answers structured, and rehearse with AI-driven mock interviews like AIOffer.me.'
                }
              ].map((item, i) => (
                <details key={i} className="group border-b pb-4">
                  <summary className="flex justify-between items-center cursor-pointer text-lg font-medium text-gray-800 hover:text-indigo-600">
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

export default AIInterviewTrendsBlogPage;