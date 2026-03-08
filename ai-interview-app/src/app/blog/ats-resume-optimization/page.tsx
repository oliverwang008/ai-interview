'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, User } from '@firebase/auth';
import Head from 'next/head';
import {
  FaFileAlt,
  FaRobot,
  FaCheckCircle,
  FaLightbulb,
  FaChevronDown,
} from 'react-icons/fa';

import { auth } from '@/firebase';
import { analytics, logEvent } from '@/firebase';

const AtsResumeOptimizationBlogPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (analytics) {
      logEvent(analytics, 'blog_view_ats_resume_optimization');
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
      logEvent(analytics, 'cta_click_ats_resume_optimization_blog');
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
        <title>ATS Resume Optimization: How to Beat the Bots and Get Seen | AIOffer.me</title>
        <meta
          name="description"
          content="Learn how to optimise your resume for Applicant Tracking Systems (ATS) so you get past the bots and in front of real recruiters. Practical tips, examples, and AI help from AIOffer.me."
        />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://aioffer.me/blog/ats-resume-optimization"
        />

        {/* Open Graph / Twitter */}
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="ATS Resume Optimization: How to Beat the Bots and Get Seen | AIOffer.me"
        />
        <meta
          property="og:description"
          content="Most resumes are screened by ATS before a human ever sees them. Learn how to format, structure, and tailor your CV so it passes automated filters."
        />
        <meta
          property="og:url"
          content="https://aioffer.me/blog/ats-resume-optimization"
        />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />
        <meta name="twitter:title" content="ATS Resume Optimization: How to Beat the Bots and Get Seen | AIOffer.me" />
        <meta name="twitter:description" content="Most resumes are screened by ATS before a human ever sees them. Learn how to format, structure, and tailor your CV so it passes automated filters." />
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
              headline: 'ATS Resume Optimization: How to Beat the Bots and Get Seen',
              datePublished: '2025-01-20',
              dateModified: '2025-03-01',
              description:
                'A practical guide to optimising your resume for Applicant Tracking Systems so you can get past automated filters and in front of real recruiters.',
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
              mainEntityOfPage: 'https://aioffer.me/blog/ats-resume-optimization',
            }),
          }}
        />

        {/* Structured Data: FAQPage */}
        <script
          id="ats-resume-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              url: 'https://aioffer.me/blog/ats-resume-optimization',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'What is an ATS-friendly resume?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'An ATS-friendly resume is formatted and written so Applicant Tracking Systems can correctly parse your information, match keywords, and rank you as a good fit for the role.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Do I really need to tailor my resume for each job?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'Yes. Tailoring your resume to each job description—especially keywords, skills, and responsibilities—significantly improves your chances of passing ATS filters.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Can AI help optimise my resume for ATS?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'AI tools like AIOffer.me can analyse your resume and job description, identify gaps, suggest better phrasing, and help you align with ATS and recruiter expectations.',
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
            ATS Resume Optimization: How to Beat the Bots and Get Seen
          </h1>
        </header>

        {/* Hero / Intro */}
        <main className="flex-grow flex items-center justify-center px-4 py-8">
          <div className="max-w-4xl text-center">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-6">
              ATS Resume Optimization: How to Beat the Bots and Get Seen
            </h1>
            <p className="text-lg text-slate-700 mb-8">
              Before a human recruiter reads your resume, there&apos;s a good
              chance a bot already has. Learn how Applicant Tracking Systems
              work—and how to write a resume they&apos;ll actually pass through.
            </p>
            <button
              onClick={startWithAI}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-7 rounded-full text-lg transition duration-300"
            >
              Optimise My Resume with AI
            </button>
          </div>
        </main>

        {/* Blog Article Section */}
        <section className="bg-white py-16">
          <div className="max-w-4xl mx-auto px-4">
            <article className="prose max-w-none prose-lg prose-headings:text-slate-900 prose-p:text-slate-700">
              <h2 className="text-3xl font-semibold mb-6">
                1. What Is an ATS and Why Does It Matter?
              </h2>
              <p className="mb-4">
                An Applicant Tracking System (ATS) is software employers use to
                store, filter, and rank job applications. Instead of manually
                reading every resume, recruiters rely on ATS to:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Parse your resume into structured fields</li>
                <li>Search for keywords that match the job description</li>
                <li>Filter out candidates who don&apos;t meet basic criteria</li>
                <li>Rank remaining candidates by relevance</li>
              </ul>
              <p className="mb-6">
                If your resume isn&apos;t ATS-friendly, it might never reach an
                actual human—even if you&apos;re a strong fit.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                2. Common ATS Resume Mistakes that Cost You Interviews
              </h2>
              <p className="mb-4">
                The good news: most ATS issues come from simple formatting and
                content mistakes that are easy to fix. Some of the most common:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Using images or text boxes instead of plain text</li>
                <li>Overly designed templates with columns and graphics</li>
                <li>Missing or vague job titles and dates</li>
                <li>Keyword stuffing or irrelevant buzzwords</li>
                <li>Uploading PDFs that don&apos;t parse cleanly</li>
              </ul>
              <p className="mb-6">
                An ATS doesn&apos;t care if your resume is “pretty”—it cares if it
                can read and understand it.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                3. How to Make Your Resume ATS-Friendly (Without Making It Ugly)
              </h2>
              <p className="mb-4">
                You don&apos;t have to choose between ATS and humans. A well-structured
                resume can satisfy both:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Use clear section headings like “Experience”, “Skills”, “Education”.</li>
                <li>Stick to simple fonts and avoid heavy graphics.</li>
                <li>Use bullet points, not paragraphs, for achievements.</li>
                <li>Spell out acronyms at least once (e.g. “Applicant Tracking System (ATS)”).</li>
              </ul>
              <p className="mb-6">
                Think of your resume as a data source: it should be easy to
                parse, search, and skim.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                4. The Role of Keywords—and How to Use Them Properly
              </h2>
              <p className="mb-4">
                ATS often scores resumes based on how well they match the job
                description. That&apos;s where keywords come in:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Include tools, technologies, and skills mentioned in the JD.</li>
                <li>Mirror the job title if it matches your background.</li>
                <li>Use both short and long forms (e.g. “SQL” and “SQL databases”).</li>
                <li>Place key skills in both the Skills section and Experience bullets.</li>
              </ul>
              <p className="mb-6">
                The key is natural alignment—not random keyword dumping that makes
                your resume sound fake.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                5. Writing Achievement-Focused Bullets that ATS (and Recruiters) Love
              </h2>
              <p className="mb-4">
                ATS may help you get through the first filter, but a human will
                ultimately make the decision. That&apos;s why your bullet points
                should focus on impact, not just responsibilities:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Start with a strong verb (Led, Built, Optimised, Reduced).</li>
                <li>Describe what you did and how you did it.</li>
                <li>Quantify results with metrics where possible.</li>
                <li>Connect your work to team or business outcomes.</li>
              </ul>
              <p className="mb-6">
                Example: instead of “Responsible for data analysis”, try “Analysed
                customer behaviour data to identify trends, helping reduce churn by
                8% over six months.”
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                6. How AIOffer.me Helps You Optimise for ATS in Minutes
              </h2>
              <p className="mb-4">
                Tailoring your resume for every job can feel exhausting. That&apos;s
                where AI can help. AIOffer.me is designed to:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>
                  <strong>Compare your resume to a job description:</strong> surface
                  missing keywords, skills, and responsibilities.
                </li>
                <li>
                  <strong>Suggest better phrasing:</strong> sharpen your bullet
                  points while keeping your voice.
                </li>
                <li>
                  <strong>Maintain ATS-friendly structure:</strong> no weird
                  formatting, no unreadable layouts.
                </li>
              </ul>
              <p className="mb-6">
                Instead of guessing what the ATS wants, you can use AI to align
                your resume with both automated filters and human expectations.
              </p>

              <div className="mt-10 flex flex-col items-center">
                <button
                  onClick={startWithAI}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-full text-lg transition duration-300 mb-3"
                >
                  Optimise My Resume for ATS
                </button>
                <p className="text-slate-500 text-sm">
                  Upload your resume and job description to see exactly what you&apos;re
                  missing.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Supporting Section: Visual cards about ATS + AIOffer */}
        <section className="bg-gradient-to-r from-purple-100 to-blue-100 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
              Key Pieces of an ATS-Ready Resume
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <FaFileAlt className="text-4xl text-indigo-600 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Clean Formatting
                </h3>
                <p className="text-gray-600">
                  Simple headings, no graphics, and easy-to-parse sections.
                </p>
              </div>
              <div className="text-center">
                <FaRobot className="text-4xl text-purple-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Smart Keywords
                </h3>
                <p className="text-gray-600">
                  Language that matches the job description without sounding robotic.
                </p>
              </div>
              <div className="text-center">
                <FaCheckCircle className="text-4xl text-green-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Measurable Impact
                </h3>
                <p className="text-gray-600">
                  Bullet points focused on outcomes, not just tasks and duties.
                </p>
              </div>
              <div className="text-center">
                <FaLightbulb className="text-4xl text-yellow-400 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Role Alignment
                </h3>
                <p className="text-gray-600">
                  A resume that clearly explains why you&apos;re a match for this
                  specific role.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-white py-16 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
              ATS Resume FAQ
            </h2>
            <div className="space-y-6 text-left">
              {[
                {
                  q: 'Can I still use a PDF resume with ATS?',
                  a:
                    'Many ATS can read PDFs, but not all. If in doubt, submit a simple, well-formatted Word document or check the employer’s instructions.',
                },
                {
                  q: 'Do design-heavy templates hurt my ATS score?',
                  a:
                    'They can. Columns, icons, images, and unusual formatting may confuse parsing, causing key information to be missed.',
                },
                {
                  q: 'How often should I tailor my resume?',
                  a:
                    'Ideally for every important application—especially when the job is competitive or highly specific.',
                },
                {
                  q: 'How does AIOffer.me help with ATS optimisation?',
                  a:
                    'AIOffer.me compares your resume to job descriptions, identifies missing skills and keywords, and suggests improved wording while keeping formats ATS-friendly.',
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

export default AtsResumeOptimizationBlogPage;