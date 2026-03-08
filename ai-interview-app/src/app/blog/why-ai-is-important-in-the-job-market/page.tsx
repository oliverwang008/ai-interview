'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaRobot, FaCheckCircle, FaUsers, FaLightbulb } from 'react-icons/fa';
import { onAuthStateChanged, User } from '@firebase/auth';
import { auth } from '@/firebase';
import { analytics, logEvent } from '@/firebase';
import { FaChevronDown } from 'react-icons/fa';
import Head from 'next/head';

const AiJobMarketBlogPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (analytics) {
      logEvent(analytics, 'blog_view_ai_job_market');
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

  const startWithAI = () => {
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
        {/* Core SEO */}
        <title>Why AI Is Becoming Essential in the Job Market | AIOffer.me</title>
        <meta
          name="description"
          content="Discover why AI is becoming essential in hiring and job searching. Learn how AI is used in resume screening, interviews, and career planning—and how you can leverage tools like AIOffer.me to stay ahead."
        />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://aioffer.me/blog/why-ai-is-important-in-the-job-market"
        />

        {/* Open Graph / Twitter */}
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Why AI Is Becoming Essential in the Job Market | AIOffer.me"
        />
        <meta
          property="og:description"
          content="AI is reshaping how companies hire—and how candidates apply. Understand the trends and learn how to use AI to stand out in your job search."
        />
        <meta
          property="og:url"
          content="https://aioffer.me/blog/why-ai-is-important-in-the-job-market"
        />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />
        <meta name="twitter:title" content="Why AI Is Becoming Essential in the Job Market | AIOffer.me" />
        <meta name="twitter:description" content="AI is reshaping how companies hire—and how candidates apply. Understand the trends and learn how to use AI to stand out in your job search." />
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
              headline: 'Why AI Is Becoming Essential in the Job Market',
              datePublished: '2025-02-10',
              dateModified: '2025-03-01',
              description:
                'AI is reshaping how companies hire and how candidates apply. Understand the major trends and learn how to use AI to stand out in your job search.',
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
                'https://aioffer.me/blog/why-ai-is-important-in-the-job-market',
            }),
          }}
        />

        {/* Structured Data: FAQPage */}
        <script
          id="ai-jobmarket-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              url:
                'https://aioffer.me/blog/why-ai-is-important-in-the-job-market',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'Why is AI becoming so important in the job market?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'AI is helping companies handle large volumes of applications, identify skills faster, and make data-informed hiring decisions. This means both employers and candidates need to understand how AI shapes the hiring process.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Does AI replace human recruiters?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'No. AI usually supports recruiters by automating repetitive tasks like resume screening and scheduling, while humans still make the final hiring decisions and evaluate culture fit.',
                  },
                },
                {
                  '@type': 'Question',
                  name:
                    'How can job seekers use AI to improve their chances of getting hired?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'Job seekers can use AI tools to optimize resumes for ATS, generate tailored cover letters, practice interviews with realistic questions, and research roles more efficiently.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Do I need to be technical to benefit from AI?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'You do not need to be a programmer. Most AI job tools are built with user-friendly interfaces that anyone can use to upgrade their applications and interview skills.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'How does AIOffer.me help me use AI in my job search?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'AIOffer.me lets you use AI to improve your resume, generate tailored cover letters, and practice interview questions based on your target job, so you can show up more prepared and confident.',
                  },
                },
              ],
            }),
          }}
        />
      </Head>

      <div className="bg-gradient-to-br from-blue-100 to-purple-100 min-h-screen flex flex-col">
        <header className="p-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800" hidden>
            Why AI Is Becoming Essential in the Job Market
          </h1>
        </header>

        {/* Hero / Intro */}
        <main className="flex-grow flex items-center justify-center px-4 py-8">
          <div className="max-w-4xl text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-6">
              Why AI Is Becoming Essential in the Job Market
            </h1>
            <p className="text-lg text-gray-700 mb-8">
              From resume screening to interview questions and even salary
              insights, AI is quietly reshaping how people get hired. Understanding
              this shift—and learning how to use AI in your favour—is now a core
              career skill, not a luxury.
            </p>
            <button
              onClick={startWithAI}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full text-lg transition duration-300"
            >
              Start Using AI for Your Job Interview Prep
            </button>
          </div>
        </main>

        {/* Blog Article Section */}
        <section className="bg-white py-16">
          <div className="max-w-4xl mx-auto px-4">
            <article className="prose max-w-none prose-lg prose-headings:text-gray-900 prose-p:text-gray-700">
              <h2 className="text-3xl font-semibold mb-6">
                1. AI Is Now Built into How Companies Hire
              </h2>
              <p className="mb-4">
                Most medium and large companies receive hundreds—or even
                thousands—of applications for a single role. To handle that volume,
                they rely on Applicant Tracking Systems (ATS) and AI-powered
                screening tools that:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Scan resumes for must-have keywords and experience</li>
                <li>
                  Rank candidates based on how closely they match the job
                  description
                </li>
                <li>
                  Flag promising profiles for recruiters to review first
                </li>
              </ul>
              <p className="mb-6">
                This means that even before a human sees your resume, an AI system
                may already have decided whether you are in the “shortlist” or the
                “no” pile. If your resume is not optimized for this reality, you
                risk being filtered out—even if you are a strong fit.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                2. AI Helps Recruiters Move Faster—So You Must Stand Out Faster
              </h2>
              <p className="mb-4">
                AI is not just used for screening. Recruiters also use it to:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Summarize long resumes and LinkedIn profiles in seconds</li>
                <li>Generate interview questions based on job requirements</li>
                <li>Compare candidates across similar skills or experience</li>
              </ul>
              <p className="mb-6">
                The positive side for candidates: if you clearly communicate your
                skills, impact, and relevance, AI makes it easier for recruiters to
                recognise you as a strong match. But you need your resume and
                answers to be structured in a way that both humans and algorithms
                can understand.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                3. AI Is Changing the Skills Employers Look For
              </h2>
              <p className="mb-4">
                As AI automates repetitive tasks, employers are increasingly
                looking for:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Problem-solving and critical thinking</li>
                <li>Communication and collaboration skills</li>
                <li>Ability to work with digital tools and AI systems</li>
              </ul>
              <p className="mb-6">
                You do not have to build AI models yourself. But showing that you
                can use AI productively—whether for analysis, research, content, or
                workflow automation—signals that you are adaptable and
                future-ready.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                4. Candidates Who Use AI Have an Edge
              </h2>
              <p className="mb-4">
                While some people fear AI, others quietly use it to:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Rewrite their resumes to match the job description</li>
                <li>Generate tailored cover letters in minutes</li>
                <li>Practice interview questions specific to the role</li>
                <li>
                  Analyse job descriptions and extract the most important skills
                </li>
              </ul>
              <p className="mb-6">
                These candidates are not “cheating”—they are leveraging tools to
                present their experience more clearly and prepare more effectively.
                The result: better applications, stronger interviews, and more job
                offers.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                5. How to Use AI Ethically in Your Job Search
              </h2>
              <p className="mb-4">
                AI should amplify your voice, not replace it. Ethical use of AI
                means:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>
                  Using AI to draft content—but editing it so it reflects your own
                  experience and tone
                </li>
                <li>
                  Never inventing skills, roles, or achievements you do not have
                </li>
                <li>
                  Practicing interview answers with AI while staying honest about
                  your background
                </li>
              </ul>
              <p className="mb-6">
                The goal is to show the best version of your real self—not a
                fictional candidate that AI hallucinated for you.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                6. How AIOffer.me Fits into This New Reality
              </h2>
              <p className="mb-4">
                AIOffer.me is designed to help you use AI the right way in your job
                search. Instead of giving you generic advice, it focuses on your
                real resume and real target job.
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>
                  <strong>AI-enhanced resumes:</strong> Improve clarity, impact,
                  and ATS-friendliness without losing your voice.
                </li>
                <li>
                  <strong>Tailored cover letters:</strong> Generate letters that
                  speak directly to the role you are applying for.
                </li>
                <li>
                  <strong>Mock interviews:</strong> Practice realistic questions
                  based on your resume and job description.
                </li>
              </ul>
              <p className="mb-6">
                Instead of guessing what hiring managers want, you can use AI to
                simulate the process—and walk into your next interview feeling more
                prepared and confident.
              </p>

              <div className="mt-10 flex flex-col items-center">
                <button
                  onClick={startWithAI}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full text-lg transition duration-300 mb-3"
                >
                  Try AI-Powered Resume & Interview Prep
                </button>
                <p className="text-gray-500 text-sm">
                  Use AI to enhance your job search—without losing your authenticity.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Supporting Section: Visual cards about AI + AIOffer */}
        <section className="bg-gradient-to-r from-purple-100 to-blue-100 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
              Where AI Shows Up in Your Job Search
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <FaRobot className="text-4xl text-blue-600 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Resume Screening
                </h3>
                <p className="text-gray-600">
                  AI-powered ATS systems scan and rank resumes long before a human
                  recruiter reviews them.
                </p>
              </div>
              <div className="text-center">
                <FaCheckCircle className="text-4xl text-green-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Job Match Quality
                </h3>
                <p className="text-gray-600">
                  Algorithms compare your skills to the job description and identify
                  how strong a match you are.
                </p>
              </div>
              <div className="text-center">
                <FaUsers className="text-4xl text-purple-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Interview Preparation
                </h3>
                <p className="text-gray-600">
                  Tools like AIOffer.me generate role-specific interview questions so
                  you can practice beforehand.
                </p>
              </div>
              <div className="text-center">
                <FaLightbulb className="text-4xl text-yellow-400 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Career Insights
                </h3>
                <p className="text-gray-600">
                  AI helps you discover skills gaps, emerging roles, and the best way
                  to position your experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-white py-16 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6 text-left">
              {[
                {
                  q: 'Will AI make it harder to get a job?',
                  a:
                    'AI changes how hiring works, but it does not automatically make it harder. Candidates who understand how AI is used—and optimise their resumes and preparation accordingly—often have an advantage.',
                },
                {
                  q: 'Can AI reject my application before a human sees it?',
                  a:
                    'Yes, in many companies your resume is pre-screened by an ATS or AI system. That is why clear structure, keywords that match the job, and relevant experience are more important than ever.',
                },
                {
                  q: 'How can I tell if a job uses AI screening?',
                  a:
                    'If you apply through a large company portal or see fields for structured data (skills, years of experience, location), there is a good chance an ATS or AI tool is involved in screening.',
                },
                {
                  q: 'Is it okay to use AI to write my resume and cover letter?',
                  a:
                    'Yes—if you treat AI as a writing assistant, not a replacement. Always review and edit the content so it accurately reflects your real skills, impact, and personality.',
                },
                {
                  q: 'How does AIOffer.me help me adapt to AI-driven hiring?',
                  a:
                    'AIOffer.me uses AI to help you, not judge you. It analyses your resume and target job to enhance your wording, generate tailored cover letters, and provide realistic interview practice so you are ready for both AI filters and human interviews.',
                },
              ].map((item, index) => (
                <details
                  key={index}
                  className="group border-b border-gray-200 pb-4 transition duration-300"
                >
                  <summary className="flex justify-between items-center cursor-pointer text-lg font-medium text-gray-800 hover:text-blue-600 transition-colors">
                    {item.q}
                    <FaChevronDown className="text-blue-600 transform transition-transform duration-300 group-open:rotate-180" />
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

export default AiJobMarketBlogPage;