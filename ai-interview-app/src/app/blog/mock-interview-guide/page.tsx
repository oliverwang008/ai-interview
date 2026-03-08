'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Head from 'next/head';
import { onAuthStateChanged, User } from '@firebase/auth';

import {
  FaLightbulb,
  FaClipboardCheck,
  FaUsers,
  FaRobot,
  FaChevronDown,
} from 'react-icons/fa';

import { auth } from '@/firebase';
import { analytics, logEvent } from '@/firebase';

const MockInterviewGuideBlogPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (analytics) {
      logEvent(analytics, 'blog_view_mock_interview_guide');
    }
  }, []);

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, (currentUser) => setUser(currentUser));
  }, []);

  const startMockInterview = () => {
    if (analytics) logEvent(analytics, 'cta_click_mock_interview_guide');

    if (user) router.push('/interview-ready');
    else router.push('/login');
  };

  return (
    <>
      <Head>
        <title>The Ultimate Mock Interview Guide (With Role-Specific Questions) | AIOffer.me</title>
        <meta
          name="description"
          content="Ace your next interview with this complete mock interview guide. Get role-specific practice questions, sample answers, and AI-generated interview simulations."
        />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://aioffer.me/blog/mock-interview-guide"
        />

        {/* Open Graph */}
        <meta property="og:type" content="article" />
        <meta property="og:title" content="The Ultimate Mock Interview Guide | AIOffer.me" />
        <meta
          property="og:description"
          content="A complete mock interview guide featuring role-specific practice questions and AI-powered interview preparation."
        />
        <meta property="og:url" content="https://aioffer.me/blog/mock-interview-guide" />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />
        <meta name="twitter:title" content="The Ultimate Mock Interview Guide | AIOffer.me" />
        <meta name="twitter:description" content="A complete mock interview guide featuring role-specific practice questions and AI-powered interview preparation." />

        {/* Structured Data */}
        <script
          id="mock-interview-guide-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              headline: 'The Ultimate Mock Interview Guide',
              datePublished: '2025-01-10',
              dateModified: '2025-03-01',
              description:
                'A complete guide to mock interviews with role-specific practice questions, examples, and AI-powered preparation.',
              author: { '@type': 'Organization', name: 'AIOffer.me' },
              publisher: {
                '@type': 'Organization',
                name: 'AIOffer.me',
                logo: { '@type': 'ImageObject', url: 'https://aioffer.me/AIOffer-me.png' },
              },
              mainEntityOfPage: 'https://aioffer.me/blog/mock-interview-guide',
            }),
          }}
        />

        {/* FAQ Schema */}
        <script
          id="mock-interview-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'How do I prepare for a mock interview?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Start with common interview questions, practise structured answers, and simulate real conversations using tools like AIOffer.me.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'What are the most common interview questions?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Common questions include “Tell me about yourself,” “Why do you want this role?”, and behavioural questions such as “Tell me about a time you overcame a challenge.”',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Can AI help with interview preparation?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. AI can generate personalised interview questions, simulate an interviewer, and help you practise with real-time feedback.',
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
            The Ultimate Mock Interview Guide
          </h1>
        </header>

        {/* Hero */}
        <main className="flex-grow flex items-center justify-center px-6 py-10">
          <div className="max-w-4xl text-center">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-6">
              The Ultimate Mock Interview Guide
            </h1>
            <p className="text-lg text-slate-700 mb-8">
              Whether you&apos;re preparing for your first job or aiming for a promotion, mock
              interviews are the fastest way to build confidence, improve communication, and
              avoid surprises. This guide includes role-based questions, examples, and AI tips.
            </p>

            <button
              onClick={startMockInterview}
              className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-8 rounded-full text-lg font-semibold transition"
            >
              Start AI Mock Interview
            </button>
          </div>
        </main>

        {/* Article */}
        <section className="bg-white py-16">
          <div className="max-w-4xl mx-auto px-4">
            <article className="prose prose-lg max-w-none prose-headings:text-slate-900 prose-p:text-slate-700">
              <h2 className="text-3xl font-semibold">1. Why Mock Interviews Matter</h2>
              <p>
                Interviews are high-pressure conversations. Mock interviews help you practise:
              </p>
              <ul className="list-disc pl-6">
                <li>Structuring your thoughts clearly</li>
                <li>Reducing anxiety through repetition</li>
                <li>Understanding what interviewers actually look for</li>
                <li>Getting feedback before the real thing</li>
              </ul>

              <h2 className="text-3xl font-semibold mt-10">2. The 10 Most Common Interview Questions</h2>
              <p>These questions appear in almost every interview:</p>
              <ul className="list-disc pl-6">
                <li>Tell me about yourself.</li>
                <li>Why do you want this job?</li>
                <li>What are your strengths?</li>
                <li>What is a weakness you’re working on?</li>
                <li>Tell me about a time you faced a challenge.</li>
                <li>Describe a time you worked in a team.</li>
                <li>How do you prioritise tasks?</li>
                <li>Why are you leaving your current job?</li>
                <li>Where do you see yourself in 5 years?</li>
                <li>Do you have any questions for us?</li>
              </ul>

              <h2 className="text-3xl font-semibold mt-10">
                3. Role-Specific Mock Interview Questions
              </h2>

              <h3 className="text-2xl font-bold mt-6">Software Engineering</h3>
              <ul className="list-disc pl-6">
                <li>Tell me about a complex bug you fixed.</li>
                <li>Describe a time you disagreed on an architecture decision.</li>
                <li>How do you ensure code quality?</li>
              </ul>

              <h3 className="text-2xl font-bold mt-6">Product Management</h3>
              <ul className="list-disc pl-6">
                <li>How do you prioritise product features?</li>
                <li>Tell me about a time you influenced a stakeholder.</li>
                <li>What’s a product you improved and how?</li>
              </ul>

              <h3 className="text-2xl font-bold mt-6">Marketing</h3>
              <ul className="list-disc pl-6">
                <li>Describe a campaign that exceeded expectations.</li>
                <li>How do you measure campaign performance?</li>
                <li>Tell me about a creative idea that worked well.</li>
              </ul>

              <h3 className="text-2xl font-bold mt-6">Sales</h3>
              <ul className="list-disc pl-6">
                <li>Tell me about a deal you closed under pressure.</li>
                <li>How do you handle objections?</li>
                <li>Describe your approach to prospecting.</li>
              </ul>

              <h3 className="text-2xl font-bold mt-6">Data Analyst / Data Scientist</h3>
              <ul className="list-disc pl-6">
                <li>Tell me about a data project that had measurable impact.</li>
                <li>How do you validate datasets?</li>
                <li>Describe a time you simplified a complex analysis.</li>
              </ul>

              <h2 className="text-3xl font-semibold mt-10">
                4. How AI Helps You Prepare Smarter
              </h2>
              <p>AI tools like AIOffer.me help you practise effectively by:</p>
              <ul className="list-disc pl-6">
                <li>Generating questions from your resume & target job</li>
                <li>Simulating a realistic interviewer</li>
                <li>Providing examples & feedback</li>
                <li>Tracking your improvement over time</li>
              </ul>

              <div className="mt-10 flex flex-col items-center">
                <button
                  onClick={startMockInterview}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-full text-lg transition duration-300 mb-3"
                >
                  Practise With AI Now
                </button>
                <p className="text-slate-500 text-sm">
                  Prepare in minutes, improve with every mock interview.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Role Categories Section */}
        <section className="bg-gradient-to-r from-purple-100 to-blue-100 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-slate-800 mb-12">
              Popular Mock Interview Categories
            </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <FaClipboardCheck className="text-4xl text-indigo-600 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold text-slate-800">
                Software Engineering
              </h3>
            </div>

            <div className="text-center">
              <FaUsers className="text-4xl text-purple-500 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold text-slate-800">
                Product Management
              </h3>
            </div>

            <div className="text-center">
              <FaLightbulb className="text-4xl text-yellow-400 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold text-slate-800">
                Marketing & Growth
              </h3>
            </div>

            <div className="text-center">
              <FaRobot className="text-4xl text-blue-500 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold text-slate-800">
                AI & Data Science
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-16 border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
            Mock Interview FAQ
          </h2>

          <div className="space-y-6 text-left">
            {[
              {
                q: 'How many mock interviews should I do?',
                a: 'Most candidates benefit from 3–5 mock interviews before a major interview cycle.',
              },
              {
                q: 'Should I practise with someone else?',
                a: 'Practising with humans is great, but AI tools provide unlimited, on-demand sessions tailored to your resume.',
              },
              {
                q: 'How long should mock interviews last?',
                a: 'Anywhere from 20 to 45 minutes depending on the role.',
              },
              {
                q: 'Does AIOffer.me simulate real interviewers?',
                a: 'Yes — it generates questions from your resume and job description to create highly realistic sessions.',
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

export default MockInterviewGuideBlogPage;