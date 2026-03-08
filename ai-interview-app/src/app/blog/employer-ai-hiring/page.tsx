'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaRobot, FaCheckCircle, FaUsers, FaLightbulb, FaChevronDown } from 'react-icons/fa';
import { onAuthStateChanged, User } from '@firebase/auth';
import { auth } from '@/firebase';
import { analytics, logEvent } from '@/firebase';
import Head from 'next/head';

const EmployerAIHiringBlogPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (analytics) {
      logEvent(analytics, 'blog_view_employer_ai_hiring');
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
      logEvent(analytics, 'cta_click_employer_ai_hiring_blog');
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
        <title>What Employers Really Think About AI When Hiring | AIOffer.me</title>
        <meta
          name="description"
          content="Understand how employers view AI in recruitment—from resume screening to interviews. Learn what companies value, what concerns they have, and how applicants can adapt."
        />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://aioffer.me/blog/employer-ai-hiring"
        />

        {/* Open Graph / Twitter */}
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="What Employers Really Think About AI When Hiring | AIOffer.me"
        />
        <meta
          property="og:description"
          content="Explore employer attitudes toward AI in hiring—including trust, expectations, and the new skills they want candidates to demonstrate."
        />
        <meta
          property="og:url"
          content="https://aioffer.me/blog/employer-ai-hiring"
        />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />
        <meta name="twitter:title" content="What Employers Really Think About AI When Hiring | AIOffer.me" />
        <meta name="twitter:description" content="Explore employer attitudes toward AI in hiring—including trust, expectations, and the new skills they want candidates to demonstrate." />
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
              headline: 'What Employers Really Think About AI When Hiring',
              datePublished: '2025-03-05',
              dateModified: '2025-03-08',
              description:
                'Insights into how employers view AI in hiring—from screening to evaluation—and what candidates should know.',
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
              mainEntityOfPage: 'https://aioffer.me/blog/employer-ai-hiring',
            }),
          }}
        />

        {/* Structured Data: FAQPage */}
        <script
          id="employer-ai-hiring-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              url: 'https://aioffer.me/blog/employer-ai-hiring',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'Do employers trust AI in hiring?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'Most employers trust AI for tasks like resume screening and skill matching, but still rely on humans for final hiring decisions.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'What parts of hiring do companies use AI for?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'Common tasks include resume screening, job matching, summarizing profiles, ranking candidates, and generating interview questions.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'How can applicants impress employers who use AI?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text:
                      'By tailoring resumes to job descriptions, showcasing quantifiable achievements, demonstrating adaptability, and using AI tools to improve preparation.',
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
            Employer Attitudes Toward AI in Hiring
          </h1>
        </header>

        {/* Hero / Intro */}
        <main className="flex-grow flex items-center justify-center px-4 py-8">
          <div className="max-w-4xl text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-6">
              What Employers Really Think About AI When Hiring
            </h1>
            <p className="text-lg text-gray-700 mb-8">
              AI is now part of the hiring process at many companies—but how do
              employers actually feel about it? Here’s what they value, what they
              worry about, and how you can adapt your job search strategy.
            </p>
            <button
              onClick={startWithAI}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full text-lg transition duration-300"
            >
              Make Your Application AI & Recruiter Ready
            </button>
          </div>
        </main>

        {/* Blog Article Section */}
        <section className="bg-white py-16">
          <div className="max-w-4xl mx-auto px-4">
            <article className="prose max-w-none prose-lg prose-headings:text-gray-900 prose-p:text-gray-700">
              <h2 className="text-3xl font-semibold mb-6">
                1. Why Employers Turn to AI in the First Place
              </h2>
              <p className="mb-4">
                Most hiring teams are overwhelmed by volume. A single job posting
                can attract hundreds—or even thousands—of applications. AI tools
                help employers:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Scan resumes for key skills and experience</li>
                <li>Quickly filter out clearly irrelevant applications</li>
                <li>Rank candidates against the job description</li>
                <li>Surface a shortlist for human review</li>
              </ul>
              <p className="mb-6">
                From an employer’s point of view, AI is less about replacing humans
                and more about surviving the workload. But for candidates, it means
                your resume must be clear, relevant, and easy for algorithms to
                understand.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                2. Employers Still Want Humans Making the Final Call
              </h2>
              <p className="mb-4">
                Despite the hype, most employers are still cautious about letting AI
                make high-stakes decisions on its own. They use it as a{" "}
                <strong>filter</strong>, not as the final judge.
              </p>
              <p className="mb-4">Common concerns employers have about AI include:</p>
              <ul className="list-disc pl-6 mb-6">
                <li>Missing great candidates who don’t “fit the pattern”</li>
                <li>Bias in training data carrying over into hiring decisions</li>
                <li>Lack of context around career breaks or non-linear paths</li>
                <li>Overreliance on keywords instead of real skill</li>
              </ul>
              <p className="mb-6">
                That’s why interviews, case studies, and human conversations still
                carry a lot of weight. AI gets you into the room; people decide what
                happens next.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                3. How Employers Feel About Candidates Using AI
              </h2>
              <p className="mb-4">
                Many job seekers worry employers will “catch” them using AI and see
                it as cheating. In reality, most employers are perfectly comfortable
                with AI-assisted applications—as long as:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>The information is accurate and honest</li>
                <li>The candidate can still talk clearly about their experience</li>
                <li>The application reflects real skills, not fiction</li>
              </ul>
              <p className="mb-6">
                In fact, employers often see AI literacy as a good sign. It shows
                you can work with modern tools, write clearly, and present
                information effectively.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                4. The Traits Employers Are Really Looking For in an AI World
              </h2>
              <p className="mb-4">
                As AI automates more repetitive tasks, employers are prioritising
                skills that go beyond what software can do:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Communication and storytelling</li>
                <li>Critical thinking and problem-solving</li>
                <li>Collaboration and emotional intelligence</li>
                <li>Adaptability and willingness to learn new tools</li>
              </ul>
              <p className="mb-6">
                If AI can summarise your CV, your job is to bring depth, judgment,
                and personality that AI can’t replicate.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                5. What Employers Expect from an “AI-Ready” Resume
              </h2>
              <p className="mb-4">
                When employers know an ATS or AI system is screening applications,
                they quietly hope candidates make their life easier by structuring
                their resumes well. In practice, that means:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Clear section headings (Experience, Skills, Education)</li>
                <li>Simple formatting that parses cleanly</li>
                <li>Keywords that match the job description naturally</li>
                <li>Bullet points focused on outcomes and impact</li>
              </ul>
              <p className="mb-6">
                A resume that is both AI-friendly and human-readable will stand out
                all the way through the process.
              </p>

              <h2 className="text-3xl font-semibold mb-6">
                6. How AIOffer.me Helps You Match Employer Expectations
              </h2>
              <p className="mb-4">
                AIOffer.me is built to help you show up the way modern employers
                expect: clear, relevant, and prepared. Instead of guessing, you can
                use AI to refine your materials and practise your story.
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>
                  <strong>AI-optimised resumes:</strong> Improve clarity, structure,
                  and job alignment.
                </li>
                <li>
                  <strong>Tailored cover letters:</strong> Speak directly to the
                  company’s needs and language.
                </li>
                <li>
                  <strong>Mock interviews:</strong> Practise realistic questions
                  generated from your resume and target role.
                </li>
              </ul>
              <p className="mb-6">
                Employers are using AI to find the right people. You can use AI to
                become easier to find.
              </p>

              <div className="mt-10 flex flex-col items-center">
                <button
                  onClick={startWithAI}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full text-lg transition duration-300 mb-3"
                >
                  Try AI-Powered Resume & Interview Prep
                </button>
                <p className="text-gray-500 text-sm">
                  Use AI to present your best real self to employers.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Supporting Section: Visual cards about employer use of AI */}
        <section className="bg-gradient-to-r from-purple-100 to-blue-100 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
              How Employers Use AI in Hiring
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <FaRobot className="text-4xl text-blue-600 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Resume Screening
                </h3>
                <p className="text-gray-600">
                  ATS and AI tools filter and rank resumes before a recruiter sees
                  them.
                </p>
              </div>
              <div className="text-center">
                <FaCheckCircle className="text-4xl text-green-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Candidate Matching
                </h3>
                <p className="text-gray-600">
                  Algorithms compare your profile to the job and highlight strong
                  fits.
                </p>
              </div>
              <div className="text-center">
                <FaUsers className="text-4xl text-purple-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Interview Support
                </h3>
                <p className="text-gray-600">
                  AI helps generate structured interview questions and summaries for
                  hiring managers.
                </p>
              </div>
              <div className="text-center">
                <FaLightbulb className="text-4xl text-yellow-400 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Hiring Insights
                </h3>
                <p className="text-gray-600">
                  Data from AI tools informs where to source, who to interview, and
                  how to refine roles.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-white py-16 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
              Employer AI Hiring FAQ
            </h2>
            <div className="space-y-6 text-left">
              {[
                {
                  q: 'Do employers actually like using AI?',
                  a:
                    'Most employers see AI as a way to save time and reduce manual work, especially in early screening. They still want humans to make final decisions.',
                },
                {
                  q: 'Can AI reject my application before a human sees it?',
                  a:
                    'Yes. If your resume is unclear or doesn’t match the job requirements, AI-based filters may remove it before a recruiter reviews it.',
                },
                {
                  q: 'Is it acceptable to use AI on my resume or cover letter?',
                  a:
                    'Yes, as long as the content is accurate and truly reflects your experience. Many employers expect candidates to use modern tools.',
                },
                {
                  q: 'How can I stand out in an AI-driven hiring process?',
                  a:
                    'Tailor your resume to the job description, highlight measurable achievements, keep formatting clean, and use tools like AIOffer.me to prepare for both AI filters and human interviews.',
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

export default EmployerAIHiringBlogPage;