'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Head from 'next/head';
import { onAuthStateChanged, User } from '@firebase/auth';
import {
  FaCheckCircle,
  FaUsers,
  FaLightbulb,
  FaRobot,
  FaChevronDown,
} from 'react-icons/fa';

import { auth } from '@/firebase';
import { analytics, logEvent } from '@/firebase';

const BehaviouralStarMethodBlogPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (analytics) {
      logEvent(analytics, 'blog_view_behavioural_star_method');
    }
  }, []);

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
  }, []);

  const startWithAI = () => {
    if (analytics) {
      logEvent(analytics, 'cta_click_behavioural_star_method_blog');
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
        {/* Core SEO */}
        <title>
          How to Answer Behavioural Interview Questions Using the STAR Method
          (With AI Examples) | AIOffer.me
        </title>
        <meta
          name="description"
          content="Master behavioural interview questions using the STAR method. Learn how to structure your answers, see real examples, and practise with AI-powered mock interviews on AIOffer.me."
        />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://aioffer.me/blog/behavioural-interview-star-method"
        />

        {/* Open Graph / Twitter */}
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="How to Answer Behavioural Interview Questions Using the STAR Method (With AI Examples) | AIOffer.me"
        />
        <meta
          property="og:description"
          content="A practical guide to answering behavioural interview questions with the STAR method—including examples and how to practise with AI."
        />
        <meta
          property="og:url"
          content="https://aioffer.me/blog/behavioural-interview-star-method"
        />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />
        <meta name="twitter:title" content="How to Answer Behavioural Interview Questions Using the STAR Method (With AI Examples) | AIOffer.me" />
        <meta name="twitter:description" content="A practical guide to answering behavioural interview questions with the STAR method—including examples and how to practise with AI." />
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
          id="blogpost-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              headline:
                'How to Answer Behavioural Interview Questions Using the STAR Method (With AI Examples)',
              datePublished: '2025-01-25',
              dateModified: '2025-03-01',
              description:
                'A step-by-step guide to answering behavioural interview questions using the STAR framework, plus examples and AI-powered practice tips.',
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
                'https://aioffer.me/blog/behavioural-interview-star-method',
            }),
          }}
        />

        {/* Structured Data: FAQPage */}
        <script
          id="behavioural-star-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              url:
                'https://aioffer.me/blog/behavioural-interview-star-method',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'What is the STAR method in interviews?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'STAR stands for Situation, Task, Action, Result. It is a simple framework to structure behavioural interview answers in a clear, outcome-focused way.',
                  },
                },
                {
                  '@type': 'Question',
                  name:
                    'Why do employers ask behavioural interview questions?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'Behavioural questions help employers see how you have handled real situations in the past, which often predicts how you will behave in similar situations in the future.',
                  },
                },
                {
                  '@type': 'Question',
                  name:
                    'Can AI help me practise behavioural interview questions?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'Yes. AI tools like AIOffer.me can generate role-specific behavioural questions, help you structure answers with STAR, and provide feedback on clarity and impact.',
                  },
                },
              ],
            }),
          }}
        />
      </Head>

      <div className="bg-gradient-to-br from-indigo-50 via-sky-50 to-white min-h-screen flex flex-col">
        <header className="p-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-slate-900" hidden>
            How to Answer Behavioural Interview Questions Using the STAR Method
          </h1>
        </header>

        {/* Hero / Intro */}
        <main className="flex-grow flex items-center justify-center px-4 py-8">
          <div className="max-w-4xl text-center">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-6">
              How to Answer Behavioural Interview Questions Using the STAR
              Method (With AI Examples)
            </h1>
            <p className="text-lg text-slate-700 mb-8">
              Questions like “Tell me about a time…” can make or break your
              interview. With the STAR method—and a bit of AI help—you can turn
              your past experiences into clear, confident stories that stand out.
            </p>
            <button
              onClick={startWithAI}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-7 rounded-full text-lg transition duration-300"
            >
              Practise Behavioural Questions With AI
            </button>
          </div>
        </main>

        {/* Blog Article Section */}
        <section className="bg-white py-16">
          <div className="max-w-4xl mx-auto px-4">
            <article className="prose max-w-none prose-lg prose-headings:text-slate-900 prose-p:text-slate-700">
              <h2 className="text-3xl font-semibold mb-6">
                1. What Are Behavioural Interview Questions?
              </h2>
              <p className="mb-4">
                Behavioural interview questions usually start with phrases like:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>“Tell me about a time when…”</li>
                <li>“Give me an example of…”</li>
                <li>“Describe a situation where you…”</li>
              </ul>
              <p className="mb-6">
                Instead of testing theory, employers want proof. They&apos;re
                looking for real examples of how you handle pressure, conflict,
                deadlines, ambiguity, or teamwork—because past behaviour often
                predicts future behaviour.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                2. The STAR Method: Your Simple Structure for Strong Answers
              </h2>
              <p className="mb-4">
                STAR is a framework that keeps your answers clear and focused:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>
                  <strong>Situation:</strong> Set the scene with brief context.
                </li>
                <li>
                  <strong>Task:</strong> Explain your responsibility or goal.
                </li>
                <li>
                  <strong>Action:</strong> Describe what you did, step by step.
                </li>
                <li>
                  <strong>Result:</strong> Share the outcome—and quantify it if
                  you can.
                </li>
              </ul>
              <p className="mb-6">
                The key is balance: enough detail to be concrete, but not so
                much that you get lost in the story or run for five minutes.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                3. Example: Answering “Tell Me About a Time You Worked Under
                Pressure”
              </h2>
              <p className="mb-4">Here&apos;s a STAR-style example:</p>
              <ul className="list-disc pl-6 mb-6">
                <li>
                  <strong>Situation:</strong> “In my previous role as a data
                  analyst, we had a key client presentation and discovered a
                  major inconsistency in the dashboard the night before.”
                </li>
                <li>
                  <strong>Task:</strong> “I was responsible for fixing the data
                  issue and making sure the story still made sense by the
                  morning.”
                </li>
                <li>
                  <strong>Action:</strong> “I traced the problem to a broken
                  ETL step, corrected the query, re-ran the pipeline, and added
                  extra checks. I then simplified the slides so the account
                  manager could still tell a clear story without overwhelming
                  the client with technical detail.”
                </li>
                <li>
                  <strong>Result:</strong> “The presentation went smoothly, the
                  client renewed their contract for another year, and we later
                  rolled out the new quality checks across all dashboards.”
                </li>
              </ul>
              <p className="mb-6">
                Notice how this answer is specific, structured, and ends with a
                clear positive impact.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                4. Common Mistakes Candidates Make With Behavioural Answers
              </h2>
              <p className="mb-4">
                Even strong candidates can slip up on behavioural questions. The
                most common mistakes include:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Talking about a team achievement without your role in it</li>
                <li>Getting lost in context and never reaching the result</li>
                <li>Staying too generic (“we improved things a lot”)</li>
                <li>Choosing stories that are too old or not relevant</li>
              </ul>
              <p className="mb-6">
                Using STAR forces you to stay anchored: the interviewer should
                clearly see what you did and why it mattered.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                5. How to Prepare Your “Behavioural Story Bank”
              </h2>
              <p className="mb-4">
                Instead of trying to invent answers in the moment, build a small
                library of stories you can adapt. For example:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>A time you handled conflict or disagreement</li>
                <li>A time you made a mistake and fixed it</li>
                <li>A time you led a project or initiative</li>
                <li>A time you worked with limited information</li>
                <li>A time you had to learn something quickly</li>
              </ul>
              <p className="mb-6">
                Write each story in STAR format. Then, during an interview, you
                can quickly adapt them to questions about leadership,
                communication, problem-solving, or ownership.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                6. Where AI Comes In: Practising STAR Answers With AIOffer.me
              </h2>
              <p className="mb-4">
                Practising alone can be awkward. Practising with friends isn&apos;t
                always consistent. That&apos;s where AI can help:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>
                  <strong>Role-specific questions:</strong> AIOffer.me reads
                  your resume and job description to generate realistic
                  behavioural questions for the role you want.
                </li>
                <li>
                  <strong>STAR-focused feedback:</strong> See if your answers
                  clearly cover Situation, Task, Action, and Result—or if
                  you&apos;re missing a piece.
                </li>
                <li>
                  <strong>Example answers:</strong> Compare your response to AI
                  examples to refine structure, clarity, and impact.
                </li>
              </ul>
              <p className="mb-6">
                The goal isn&apos;t to memorise robotic scripts—it&apos;s to get
                comfortable telling your real stories in a clear, confident way.
              </p>

              <div className="mt-10 flex flex-col items-center">
                <button
                  onClick={startWithAI}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-full text-lg transition duration-300 mb-3"
                >
                  Start Practising STAR Answers With AI
                </button>
                <p className="text-slate-500 text-sm">
                  Use AI to rehearse your real stories until they feel natural,
                  not scripted.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Supporting Section: Example Behavioural Themes */}
        <section className="bg-gradient-to-r from-purple-100 to-blue-100 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
              Behavioural Areas Employers Care About
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <FaCheckCircle className="text-4xl text-emerald-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Ownership
                </h3>
                <p className="text-gray-600">
                  Stories where you took responsibility—especially when things
                  were unclear or went wrong.
                </p>
              </div>
              <div className="text-center">
                <FaUsers className="text-4xl text-indigo-600 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Collaboration
                </h3>
                <p className="text-gray-600">
                  Times you worked across teams, handled conflict, or influenced
                  others.
                </p>
              </div>
              <div className="text-center">
                <FaLightbulb className="text-4xl text-yellow-400 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Problem-Solving
                </h3>
                <p className="text-gray-600">
                  Examples where you analysed a problem and drove a meaningful
                  result.
                </p>
              </div>
              <div className="text-center">
                <FaRobot className="text-4xl text-purple-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Adaptability
                </h3>
                <p className="text-gray-600">
                  Stories where you learned quickly, adapted to change, or
                  picked up new tools—like AI.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-white py-16 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
              Behavioural Interview & STAR FAQ
            </h2>
            <div className="space-y-6 text-left">
              {[
                {
                  q: 'How long should a STAR answer be?',
                  a:
                    'Usually 1–2 minutes. Long enough to be specific and show impact, but short enough to keep the interviewer engaged.',
                },
                {
                  q: 'Can I reuse the same story for different questions?',
                  a:
                    'Yes, as long as it truly fits the question. A strong story can often be adapted to show leadership, problem-solving, or teamwork.',
                },
                {
                  q: 'What if I don’t have work experience?',
                  a:
                    'Use examples from school projects, internships, volunteering, part-time jobs, or personal projects. The structure still applies.',
                },
                {
                  q: 'How does AIOffer.me help with behavioural interviews?',
                  a:
                    'AIOffer.me generates behavioural questions from your resume and target job, then helps you practice and refine STAR answers with feedback and examples.',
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

export default BehaviouralStarMethodBlogPage;