'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Head from 'next/head';
import { onAuthStateChanged, User } from '@firebase/auth';
import {
  FaRobot,
  FaCheckCircle,
  FaUserTie,
  FaComments,
  FaChevronDown,
} from 'react-icons/fa';

import { auth } from '@/firebase';
import { analytics, logEvent } from '@/firebase';

const AiBehavioralInterviewBlogPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (analytics) {
      logEvent(analytics, 'blog_view_ai_behavioral_interview');
    }
  }, []);

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, (currentUser) => setUser(currentUser));
  }, []);

  const startMockInterview = () => {
    if (analytics) {
      logEvent(analytics, 'cta_click_ai_behavioral_interview_blog');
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
          How to Use AI to Practice Behavioural Interview Questions (With STAR Examples) | AIOffer.me
        </title>
        <meta
          name="description"
          content="Learn how to use AI to practise behavioural interview questions using the STAR method. Get realistic prompts, practice answers, and personalised feedback to sound more confident and structured."
        />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://aioffer.me/blog/ai-behavioral-interview-practice"
        />

        {/* Open Graph / Twitter */}
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="How to Use AI to Practice Behavioural Interview Questions (With STAR Examples) | AIOffer.me"
        />
        <meta
          property="og:description"
          content="Discover how AI can help you practise behavioural interview questions using the STAR framework so you sound clear, confident, and job-ready."
        />
        <meta
          property="og:url"
          content="https://aioffer.me/blog/ai-behavioral-interview-practice"
        />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />
        <meta name="twitter:title" content="How to Use AI to Practice Behavioural Interview Questions (With STAR Examples) | AIOffer.me" />
        <meta name="twitter:description" content="Discover how AI can help you practise behavioural interview questions using the STAR framework so you sound clear, confident, and job-ready." />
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
          id="ai-behavioral-blogpost-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              headline:
                'How to Use AI to Practice Behavioural Interview Questions (With STAR Examples)',
              datePublished: '2025-02-01',
              dateModified: '2025-03-01',
              description:
                'A practical guide to using AI to practise behavioural interview questions with the STAR method, so your answers sound structured and confident.',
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
                'https://aioffer.me/blog/ai-behavioral-interview-practice',
            }),
          }}
        />

        {/* Structured Data: FAQPage */}
        <script
          id="ai-behavioral-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              url: 'https://aioffer.me/blog/ai-behavioral-interview-practice',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'What are behavioural interview questions?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'Behavioural interview questions ask you to describe how you handled past situations—for example, conflict, tight deadlines, or learning something quickly. They usually start with “Tell me about a time when…”',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'What is the STAR method for interviews?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'STAR stands for Situation, Task, Action, Result. It is a structure for telling concise, clear stories that show what you did and what impact you had.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'How can AI help me prepare for behavioural interviews?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'AI can generate realistic behavioural questions, help you structure your answers using STAR, and give feedback on clarity, length, and relevance to the role.',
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
            How to Use AI to Practice Behavioural Interview Questions (With STAR Examples)
          </h1>
        </header>

        {/* Hero / Intro */}
        <main className="flex-grow flex items-center justify-center px-4 py-8">
          <div className="max-w-4xl text-center">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-6">
              Use AI to Practise Behavioural Interview Questions (With STAR)
            </h1>
            <p className="text-lg text-slate-700 mb-8">
              Behavioural questions like “Tell me about a time…” can be the hardest
              part of an interview. AI can help you generate realistic questions,
              practise STAR answers, and sound more confident—without needing a
              human coach.
            </p>
            <button
              onClick={startMockInterview}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-full text-lg transition duration-300"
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
                What Are Behavioural Interview Questions?
              </h2>
              <p>
                Behavioural questions focus on how you acted in real situations in
                the past. The idea is simple: the way you handled challenges
                before is a strong signal of how you&apos;ll behave in the future.
              </p>
              <p>Common behavioural questions include:</p>
              <ul className="list-disc pl-6 mb-6">
                <li>
                  “Tell me about a time you had to work with a difficult stakeholder.”
                </li>
                <li>“Describe a situation where you had to learn something fast.”</li>
                <li>“Give an example of a time you made a mistake and how you handled it.”</li>
              </ul>
              <p>
                Many candidates know good stories—but struggle to explain them clearly
                under pressure. That&apos;s where structure and practice matter.
              </p>

              <h2 className="text-3xl font-semibold mb-6 mt-10">
                A Quick Refresher on the STAR Method
              </h2>
              <p>
                The STAR method is a simple framework to organise your answers so
                they&apos;re easy for interviewers to follow:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>
                  <strong>Situation:</strong> Set the context in 1–2 sentences.
                </li>
                <li>
                  <strong>Task:</strong> Explain your responsibility or goal.
                </li>
                <li>
                  <strong>Action:</strong> Describe what you did—step by step.
                </li>
                <li>
                  <strong>Result:</strong> Share the outcome, ideally with metrics.
                </li>
              </ul>
              <p>
                Great behavioural answers are usually 60–120 seconds long, hit all
                four parts, and clearly show your impact.
              </p>

              <h2 className="text-3xl font-semibold mb-6 mt-10">
                How AI Can Help You Practise Behavioural Questions
              </h2>
              <p>
                Practising behavioural questions with another person is helpful—but
                not always convenient. AI gives you a way to rehearse anytime, with
                targeted prompts and feedback.
              </p>
              <p>Here’s what AI can do for you:</p>
              <ul className="list-disc pl-6 mb-6">
                <li>
                  Generate realistic behavioural questions based on your target role.
                </li>
                <li>
                  Suggest STAR structures for your answers so you don&apos;t ramble.
                </li>
                <li>
                  Highlight where your story is unclear, too long, or missing impact.
                </li>
                <li>
                  Help you translate informal thoughts into professional language.
                </li>
              </ul>

              <h2 className="text-3xl font-semibold mb-6 mt-10">
                Step-by-Step: Practising Behavioural Answers With AI
              </h2>
              <ol className="list-decimal pl-6 mb-6">
                <li className="mb-3">
                  <strong>Start with your resume and job description.</strong> AI
                  tools like AIOffer.me can read both and generate behavioural
                  questions that match the responsibilities in the role.
                </li>
                <li className="mb-3">
                  <strong>Pick 5–10 core stories from your experience.</strong> For
                  example: a conflict you resolved, a project you led, a failure you
                  learned from, and a time you exceeded expectations.
                </li>
                <li className="mb-3">
                  <strong>Draft answers using STAR.</strong> Use AI to structure your
                  story into Situation, Task, Action, and Result. Focus on clarity,
                  not perfection.
                </li>
                <li className="mb-3">
                  <strong>Ask for feedback and tighten your answers.</strong> Let AI
                  tell you if your answer is too vague, too long, or missing impact—
                  then refine.
                </li>
                <li className="mb-3">
                  <strong>Practise out loud.</strong> You can read your answer while
                  AI plays the role of interviewer, or use it to generate follow-up
                  questions like a real hiring manager would.
                </li>
              </ol>

              <h2 className="text-3xl font-semibold mb-6 mt-10">
                Example: Turning a Messy Story into a STAR Answer
              </h2>
              <p>
                Imagine you&apos;re asked: <em>“Tell me about a time you had to work
                with a difficult teammate.”</em>
              </p>
              <p className="mb-2">
                A messy answer might jump straight into complaints, skip the result,
                or go on for 5 minutes. With AI, you can reshape it:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>
                  <strong>Situation:</strong> “In my last role as a data analyst, I
                  worked on a dashboard project with a developer who often missed
                  deadlines.”
                </li>
                <li>
                  <strong>Task:</strong> “I needed to keep the project on track while
                  maintaining a good working relationship.”
                </li>
                <li>
                  <strong>Action:</strong> “I scheduled a 1:1 to understand his
                  blockers, suggested breaking tasks into smaller milestones, and set
                  up a simple tracking sheet we both updated twice a week.”
                </li>
                <li>
                  <strong>Result:</strong> “We delivered the dashboard only one week
                  later than planned instead of a month behind, and the developer
                  kept using the tracking method on later projects.”
                </li>
              </ul>
              <p>
                AI can help you find this structure, tighten the language, and align
                the example with the competencies in the job description.
              </p>

              <h2 className="text-3xl font-semibold mb-6 mt-10">
                Using AI Without Sounding “Scripted”
              </h2>
              <p>
                A common worry is that AI will make you sound robotic. That only
                happens if you copy answers word-for-word.
              </p>
              <p>
                Instead, treat AI like a practice partner: it helps you refine your
                ideas and structure—but you still speak in your own voice.
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Use AI to get a strong first draft.</li>
                <li>Edit the wording so it sounds natural to you.</li>
                <li>Practise until you can summarise the story without reading.</li>
              </ul>

              <h2 className="text-3xl font-semibold mb-6 mt-10">
                How AIOffer.me Makes Behavioural Practice Easier
              </h2>
              <p>
                AIOffer.me doesn&apos;t just ask random questions. It reads your
                resume and job description so behavioural prompts are relevant to the
                role you&apos;re actually targeting.
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>
                  <strong>Role-specific questions:</strong> Behavioural prompts based
                  on the skills and responsibilities in your target job.
                </li>
                <li>
                  <strong>STAR-guided answers:</strong> Suggestions that keep your
                  responses structured and concise.
                </li>
                <li>
                  <strong>Sample answers & feedback:</strong> See how a strong answer
                  might sound and where you can improve.
                </li>
              </ul>
              <p>
                Over time, this practice makes it easier to stay calm, organised, and
                compelling in real interviews.
              </p>

              <div className="mt-10 flex flex-col items-center">
                <button
                  onClick={startMockInterview}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-full text-lg transition duration-300 mb-3"
                >
                  Start AI-Powered Behavioural Practice
                </button>
                <p className="text-slate-500 text-sm">
                  Practise realistic questions based on your resume and target job,
                  using the STAR method.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Supporting Section: Visual cards about AI interview practice */}
        <section className="bg-gradient-to-r from-purple-100 to-blue-100 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-slate-800 mb-12">
              What AI Adds to Your Behavioural Interview Prep
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <FaRobot className="text-4xl text-indigo-600 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-slate-800 mb-2">
                  Smart Question Generation
                </h3>
                <p className="text-slate-600 text-sm">
                  Get behavioural questions tailored to your role and experience, not random prompts.
                </p>
              </div>
              <div className="text-center">
                <FaCheckCircle className="text-4xl text-emerald-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-slate-800 mb-2">
                  Structured Answers
                </h3>
                <p className="text-slate-600 text-sm">
                  Use STAR-based guidance so your stories feel clear, concise, and complete.
                </p>
              </div>
              <div className="text-center">
                <FaUserTie className="text-4xl text-purple-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-slate-800 mb-2">
                  Role-Relevant Practice
                </h3>
                <p className="text-slate-600 text-sm">
                  Practise the types of questions real hiring managers ask for your target role.
                </p>
              </div>
              <div className="text-center">
                <FaComments className="text-4xl text-sky-600 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-slate-800 mb-2">
                  Feedback & Refinement
                </h3>
                <p className="text-slate-600 text-sm">
                  Get suggestions to tighten your stories, emphasise impact, and sound more confident.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-white py-16 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
              Behavioural Interview Prep FAQ
            </h2>
            <div className="space-y-6 text-left">
              {[
                {
                  q: 'How many behavioural stories should I prepare?',
                  a:
                    'A good rule of thumb is 6–10 strong stories that you can adapt to different questions—conflict, leadership, ownership, learning fast, failure, and impact.',
                },
                {
                  q: 'Can I read from scripts in the interview?',
                  a:
                    'It is better to internalise the structure and key points instead of reading word-for-word. AI can help you draft scripts—but you should practise until you can speak naturally.',
                },
                {
                  q: 'What if English is not my first language?',
                  a:
                    'AI can help you refine phrasing, simplify complex sentences, and practise answers until you feel more confident communicating your ideas.',
                },
                {
                  q: 'How does AIOffer.me help with behavioural practice?',
                  a:
                    'AIOffer.me uses your resume and job description to generate realistic behavioural questions and provides STAR-style guidance, sample answers, and feedback.',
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

export default AiBehavioralInterviewBlogPage;