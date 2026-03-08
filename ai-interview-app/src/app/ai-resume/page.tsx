'use client'
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { analytics, logEvent } from '@/firebase';
import { onAuthStateChanged, User } from '@firebase/auth';
import Head from 'next/head';
import { auth } from '@/firebase';
import { FaChevronDown } from 'react-icons/fa';

const AiResumeEnhancementLandingPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (auth) {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
      });

      return () => unsubscribe();
    }
  }, []);

  const enhanceResume = () => {
    if (analytics) {
      logEvent(analytics, 'load_resume_home');
    }
    if (user) {
      router.push('/resume-information');
    } else {
      router.push('/login');
    }
  };

  return (
    <>
      <Head>
        <title>AI Resume Builder | Tailor Your Resume Instantly</title>
        <meta
          name="description"
          content="Use our AI Resume Builder to instantly tailor your resume to any job description. Stand out. Save time. Apply smarter."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://aioffer.me/ai-resume" />

        {/* Social (Open Graph / Twitter) */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="AI Resume Builder | Tailor Your Resume Instantly"
        />
        <meta
          property="og:description"
          content="Upload your resume, paste job descriptions, and get tailored resumes in minutes."
        />
        <meta property="og:url" content="https://aioffer.me/ai-resume" />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />
        <meta property="og:site_name" content="AIOffer.me" />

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
        <script
          id="resume-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'How does the AI improve my resume?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Our AI compares your resume against target job descriptions, identifies gaps and weak phrasing, and optimizes wording and keywords to align with recruiter and ATS expectations.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Can I upload my existing resume in any format?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. PDF, DOCX, and text are supported. The AI extracts your content while preserving your layout where possible.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Does it work for all industries and roles?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Absolutely. The AI adapts tone and terminology for tech, marketing, finance, healthcare, design, and more.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'How accurate is the AI tailoring for each job description?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'It analyzes each posting line-by-line, mapping required skills and keywords to your content to produce a precise match.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Will the AI completely rewrite my resume?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'No. It enhances your existing content for clarity, impact, and relevance while keeping your authentic achievements.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Is my data secure when I upload my resume?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. Files are processed securely and never shared with third parties. You can delete your data at any time.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Can I generate multiple tailored resumes for different jobs?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. Upload multiple job descriptions and the AI creates a customized resume for each—saving hours of manual editing.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'How is this different from using ChatGPT for resume edits?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'This tool uses resume-specific models optimized for relevance, readability, and ATS scoring rather than general chat output.',
                  },
                },
              ],
            }),
          }}
        />
      </Head>

      <div className="flex flex-col items-center bg-slate-50 px-4 py-12 md:px-8 md:py-16 space-y-16">
        {/* Hero Section */}
        <section className="w-full max-w-5xl rounded-3xl bg-white px-6 py-10 shadow-sm md:px-10 md:py-14">
          <div className="flex flex-col gap-10 md:flex-row md:items-center">
            <div className="flex-1 space-y-5 text-center md:text-left">
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                For Job Seekers
              </p>
              <h1 className="text-4xl font-bold leading-tight md:text-5xl">
                Save Time with AI-Powered Resume Customization
              </h1>
              <p className="text-lg text-gray-600">
                Instantly tailor your resume for different job applications with AI.
                Get recruiter-ready, ATS-friendly versions in under a minute — without
                starting from scratch.
              </p>

              <ul className="mt-4 space-y-2 text-sm text-gray-700">
                <li>• Upload one resume — generate multiple tailored versions.</li>
                <li>• Optimized keywords and phrasing for every job description.</li>
                <li>• Designed to work with Applicant Tracking Systems (ATS).</li>
              </ul>

              <div className="mt-6 flex flex-col items-center gap-3 md:flex-row md:items-center">
                <button
                  onClick={enhanceResume}
                  className="whitespace-nowrap px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700"
                >
                  Try It Now
                </button>
                <p className="text-xs text-gray-500 md:ml-3">
                  Cover letter generation · Resume tailoring · ATS-friendly formatting
                </p>
              </div>
            </div>

            {/* Simple stats block instead of images */}
            <div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-6 text-sm text-gray-700">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                What you get
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="mt-1 text-lg">✅</span>
                  <div>
                    <p className="font-semibold">Clear, focused bullet points</p>
                    <p className="text-xs text-gray-600">
                      Turn vague responsibilities into quantified, impact-driven achievements.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 text-lg">✅</span>
                  <div>
                    <p className="font-semibold">Better keyword alignment</p>
                    <p className="text-xs text-gray-600">
                      Match key skills and tools from each job description to beat basic ATS filters.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 text-lg">✅</span>
                  <div>
                    <p className="font-semibold">Role-specific versions</p>
                    <p className="text-xs text-gray-600">
                      Quickly pivot the same experience for Product Manager, Data Analyst, or
                      Software Engineer roles.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social proof strip */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-gray-500 md:flex-row">
            <p>Trusted by job seekers applying to roles at:</p>
            <div className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-wide text-gray-400">
              <span className="rounded-md border border-slate-200 px-3 py-1">
                Tech &amp; Startups
              </span>
              <span className="rounded-md border border-slate-200 px-3 py-1">
                Finance &amp; Consulting
              </span>
              <span className="rounded-md border border-slate-200 px-3 py-1">
                Marketing &amp; Design
              </span>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="w-full max-w-5xl space-y-10">
          <div className="space-y-3 text-center">
            <h2 className="text-3xl font-bold">How It Works</h2>
            <p className="text-gray-600">
              Go from one generic resume to multiple job-specific versions in three simple steps.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Step 1 */}
            <div className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-sm">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl">
                📄
              </div>
              <h3 className="text-xl font-semibold">Upload Your Resume</h3>
              <p className="mt-2 text-sm text-gray-600">
                Start with your existing resume — PDF, DOCX, or text. No need to redesign your
                layout or template.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-sm">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl">
                📝
              </div>
              <h3 className="text-xl font-semibold">Paste Job Descriptions</h3>
              <p className="mt-2 text-sm text-gray-600">
                Add one or multiple job postings you&apos;re targeting. The AI analyzes each role
                line-by-line.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-sm">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl">
                ⚡
              </div>
              <h3 className="text-xl font-semibold">Get Tailored Resumes</h3>
              <p className="mt-2 text-sm text-gray-600">
                Download job-specific versions with optimized bullet points, keywords, and structure
                — ready to submit.
              </p>
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="w-full max-w-5xl space-y-8">
          <h2 className="text-center text-3xl font-bold">
            Why Use AIOffer.me Instead of Doing It Manually?
          </h2>
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="grid grid-cols-3 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <div className="px-4 py-3 text-left">Workflow</div>
              <div className="px-4 py-3 text-center">Manual Editing</div>
              <div className="px-4 py-3 text-center">AIOffer.me</div>
            </div>
            <div className="divide-y divide-slate-100 text-sm">
              <div className="grid grid-cols-3">
                <div className="px-4 py-3 text-gray-700">Time per tailored resume</div>
                <div className="px-4 py-3 text-center text-gray-500">30–60 min</div>
                <div className="px-4 py-3 text-center font-semibold text-emerald-600">
                  &lt; 1 minute
                </div>
              </div>
              <div className="grid grid-cols-3">
                <div className="px-4 py-3 text-gray-700">Consistency with job keywords</div>
                <div className="px-4 py-3 text-center text-gray-500">Depends on memory</div>
                <div className="px-4 py-3 text-center font-semibold text-emerald-600">
                  Automatically aligned
                </div>
              </div>
              <div className="grid grid-cols-3">
                <div className="px-4 py-3 text-gray-700">ATS-friendly formatting</div>
                <div className="px-4 py-3 text-center text-gray-500">Easy to break</div>
                <div className="px-4 py-3 text-center font-semibold text-emerald-600">
                  Preserved for ATS
                </div>
              </div>
              <div className="grid grid-cols-3">
                <div className="px-4 py-3 text-gray-700">Number of versions you can create</div>
                <div className="px-4 py-3 text-center text-gray-500">1–3 before burnout</div>
                <div className="px-4 py-3 text-center font-semibold text-emerald-600">
                  As many as you need
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="w-full max-w-3xl space-y-6 text-center">
          <h2 className="text-3xl font-bold">Simplify Your Job Applications</h2>
          <p className="text-lg text-gray-600">
            Stop wasting evenings rewriting the same bullet points. Let our AI enhance and tailor
            your resume for every opportunity — faster, smarter, and effortlessly.
          </p>
          <button
            onClick={enhanceResume}
            className="rounded-xl bg-blue-600 px-10 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Start Enhancing Now
          </button>
        </section>

        {/* FAQ Section */}
        <section className="w-full border-t border-gray-200 bg-white py-16">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="mb-12 text-center text-3xl font-semibold text-gray-800">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6 text-left">
              {[
                {
                  q: 'How does the AI improve my resume?',
                  a: 'Our AI scans your resume and compares it against your target job descriptions to identify skill gaps, weak phrasing, and missing keywords. It then rewrites and optimizes each section so your resume aligns perfectly with what recruiters and ATS systems are looking for.',
                },
                {
                  q: 'Can I upload my existing resume in any format?',
                  a: 'Yes. You can upload resumes in PDF, DOCX, or text formats. The AI automatically extracts your content while keeping your original structure and layout intact.',
                },
                {
                  q: 'Does it work for all industries and roles?',
                  a: 'Absolutely. Whether you’re applying for roles in tech, marketing, finance, healthcare, or design, our AI adapts its language and tone to match your industry’s expectations.',
                },
                {
                  q: 'How accurate is the AI tailoring for each job description?',
                  a: 'Very accurate — the AI analyzes every job posting line-by-line, mapping required skills, experience, and keywords to your resume content. The result is a resume precisely customized to each position.',
                },
                {
                  q: 'Will the AI completely rewrite my resume?',
                  a: 'No. It enhances your existing content — refining word choice, phrasing, and formatting for clarity and impact — while keeping your authentic experience and achievements intact.',
                },
                {
                  q: 'Is my data secure when I upload my resume?',
                  a: 'Yes. All uploaded files are encrypted and processed securely. Your data is never shared with third parties and can be deleted from your account at any time.',
                },
                {
                  q: 'Can I generate multiple tailored resumes for different jobs?',
                  a: (
                    <>
                      Definitely. You can upload multiple job descriptions, and the AI will produce
                      a customized resume for each one. This saves hours compared to manual editing.
                      Explore this feature on the{' '}
                      <span
                        onClick={() => router.push('/pricing')}
                        className="cursor-pointer text-blue-600 hover:underline"
                      >
                        Pro plan
                      </span>
                      .
                    </>
                  ),
                },
                {
                  q: 'How is this different from using ChatGPT for resume edits?',
                  a: 'Unlike general AI chat tools, our system has a resume-specific engine trained on real recruiter data and job-matching models. It doesn’t just generate text — it optimizes for relevance, readability, and ATS scoring.',
                },
              ].map((item, index) => (
                <details
                  key={index}
                  className="group border-b border-gray-200 pb-4 transition duration-300"
                >
                  <summary className="flex cursor-pointer items-center justify-between text-lg font-medium text-gray-800 transition-colors hover:text-blue-600">
                    {item.q}
                    <FaChevronDown className="text-blue-600 transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 leading-relaxed text-gray-600">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AiResumeEnhancementLandingPage;