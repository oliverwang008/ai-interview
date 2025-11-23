'use client';

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Head from "next/head";
import { onAuthStateChanged, User } from "@firebase/auth";
import {
  FaTimesCircle,
  FaFileAlt,
  FaUserTimes,
  FaExclamationTriangle,
  FaChevronDown,
} from "react-icons/fa";

import { auth } from "@/firebase";
import { analytics, logEvent } from "@/firebase";

const ResumeMistakesBlogPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  // track blog view
  useEffect(() => {
    if (analytics) {
      logEvent(analytics, "blog_view_resume_mistakes");
    }
  }, []);

  // auth state
  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, (currentUser) => setUser(currentUser));
  }, []);

  const startOptimizing = () => {
    if (analytics) {
      logEvent(analytics, "cta_click_resume_mistakes_blog");
    }
    if (user) router.push("/resume-information");
    else router.push("/login");
  };

  return (
    <>
      <Head>
        {/* SEO */}
        <title>
          10 Common Resume Mistakes That Cost You Interviews | AIOffer.me
        </title>

        <meta
          name="description"
          content="Avoid these 10 common resume mistakes that stop recruiters and AI systems from shortlisting you. Learn how to fix formatting issues, unclear summaries, weak bullet points, wrong keywords, and more."
        />
        <link
          rel="canonical"
          href="https://aioffer.me/blog/resume-mistakes-that-reduce-interview-chances"
        />
        <meta name="robots" content="index, follow" />

        {/* OG */}
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="10 Common Resume Mistakes That Cost You Interviews | AIOffer.me"
        />
        <meta
          property="og:description"
          content="Learn the most common resume mistakes that reduce your interview chances — and how to fix them fast using AI-powered tools."
        />
        <meta
          property="og:url"
          content="https://aioffer.me/blog/resume-mistakes-that-reduce-interview-chances"
        />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />

        {/* Structured Data: BlogPosting */}
        <script
          id="resume-mistakes-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline:
                "10 Common Resume Mistakes That Reduce Your Interview Chances",
              description:
                "Avoid common resume mistakes that stop recruiters and ATS systems from picking you. Learn how to fix formatting, keywords, bullet points, and more.",
              author: { "@type": "Organization", name: "AIOffer.me" },
              publisher: {
                "@type": "Organization",
                name: "AIOffer.me",
                logo: {
                  "@type": "ImageObject",
                  url: "https://aioffer.me/AIOffer-me.png",
                },
              },
              mainEntityOfPage:
                "https://aioffer.me/blog/resume-mistakes-that-reduce-interview-chances",
            }),
          }}
        />

        {/* FAQ Structured Data */}
        <script
          id="resume-mistakes-faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "What’s the biggest resume mistake candidates make?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text:
                      "One of the biggest mistakes is using vague, generic bullet points without measurable impact. Recruiters need clarity and specific results, not tasks.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can formatting mistakes affect ATS?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text:
                      "Yes. Complex formatting, tables, columns, images, and unusual fonts often confuse ATS systems, causing important content to be ignored.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How can I fix resume mistakes quickly?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text:
                      "Use AI tools like AIOffer.me to identify missing keywords, improve structure, rewrite weak bullet points, and make ATS-friendly adjustments.",
                  },
                },
              ],
            }),
          }}
        />
      </Head>

      {/* PAGE */}
      <div className="bg-gradient-to-br from-indigo-50 via-sky-50 to-white min-h-screen flex flex-col">
        <header className="p-6">
          <h1 hidden>
            10 Common Resume Mistakes That Reduce Your Interview Chances
          </h1>
        </header>

        {/* HERO */}
        <main className="flex-grow flex items-center justify-center px-4 py-8">
          <div className="max-w-3xl text-center">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-6">
              10 Common Resume Mistakes That Reduce Your Interview Chances
            </h1>
            <p className="text-lg text-slate-700 mb-8">
              Recruiters and AI resume screeners reject thousands of applications
              for the same predictable mistakes. Fix these errors, and your chances
              of getting interviews rise instantly.
            </p>
            <button
              onClick={startOptimizing}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-full text-lg transition"
            >
              Fix My Resume With AI
            </button>
          </div>
        </main>

        {/* ARTICLE */}
        <section className="bg-white py-16">
          <div className="max-w-4xl mx-auto px-4">
            <article className="prose max-w-none prose-lg prose-headings:text-slate-900 prose-p:text-slate-700">
              <h2 className="text-3xl font-semibold mt-10">1. Weak, Vague Bullet Points</h2>
              <p>
                Resume bullets like “Helped with reporting” or “Worked on projects”
                tell recruiters nothing. You must show impact using:
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Action + Task + Result</li>
                <li>Numbers, metrics, or measurable outcomes</li>
                <li>Clear ownership</li>
              </ul>

              <h2 className="text-3xl font-semibold mt-10">2. No Keywords from the Job Description</h2>
              <p>
                If your resume doesn&apos;t match the language of the job posting,
                recruiters—and AI—will assume you&apos;re not relevant.
              </p>

              <h2 className="text-3xl font-semibold mt-10">3. Overly Complex Formatting</h2>
              <p>
                Tables, columns, icons, and decorative elements often break ATS
                parsing. Stick to simple, clean formatting.
              </p>

              <h2 className="text-3xl font-semibold mt-10">4. Job Descriptions Instead of Achievements</h2>
              <p>
                Recruiters know what a “Project Manager” does—they don&apos;t want to
                read your job description. They want evidence of impact.
              </p>

              <h2 className="text-3xl font-semibold mt-10">5. Not Tailoring to the Role</h2>
              <p>
                Generic resumes rarely get interviews. Tailoring each version
                improves relevance and ranking in ATS.
              </p>

              <h2 className="text-3xl font-semibold mt-10">6. Unclear Career Story</h2>
              <p>
                A good resume flows logically. Unexplained gaps, randomness, or poor
                structure confuse recruiters.
              </p>

              <h2 className="text-3xl font-semibold mt-10">7. Long Paragraphs No One Reads</h2>
              <p>
                Recruiters skim—your resume should be scannable. Use bullet points,
                spacing, and short sentences.
              </p>

              <h2 className="text-3xl font-semibold mt-10">8. Typos and Inconsistent Formatting</h2>
              <p>
                Small mistakes signal carelessness. Consistency is a sign of
                professionalism.
              </p>

              <h2 className="text-3xl font-semibold mt-10">9. Missing Impact Numbers</h2>
              <p>
                Numbers make achievements credible. Even approximate figures improve
                clarity and persuasion.
              </p>

              <h2 className="text-3xl font-semibold mt-10">10. No Clear Skills Section</h2>
              <p>
                Recruiters often skim skills first. Missing or poorly structured
                skills sections hurt your chances.
              </p>

              <div className="mt-12 flex flex-col items-center">
                <button
                  onClick={startOptimizing}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-10 rounded-full text-lg transition mb-3"
                >
                  Improve My Resume With AI
                </button>
                <p className="text-slate-500 text-sm">
                  Upload your resume & JD — get instant tailoring suggestions.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* VISUAL CARDS */}
        <section className="bg-gradient-to-r from-purple-100 to-blue-100 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-slate-800 mb-12">
              The Cost of Common Resume Mistakes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <FaFileAlt className="text-4xl text-indigo-600 mb-4 mx-auto" />
                <h3 className="font-semibold text-slate-800 text-xl mb-2">
                  ATS Rejections
                </h3>
                <p className="text-slate-600">
                  Formatting or keyword issues can eliminate your resume instantly.
                </p>
              </div>

              <div className="text-center">
                <FaUserTimes className="text-4xl text-red-500 mb-4 mx-auto" />
                <h3 className="font-semibold text-slate-800 text-xl mb-2">
                  Lost Recruiter Interest
                </h3>
                <p className="text-slate-600">
                  Long paragraphs & vague bullets make recruiters skip your profile.
                </p>
              </div>

              <div className="text-center">
                <FaExclamationTriangle className="text-4xl text-yellow-500 mb-4 mx-auto" />
                <h3 className="font-semibold text-slate-800 text-xl mb-2">
                  Misaligned Messaging
                </h3>
                <p className="text-slate-600">
                  If your resume doesn&apos;t match the JD, you seem like a poor fit.
                </p>
              </div>

              <div className="text-center">
                <FaTimesCircle className="text-4xl text-purple-500 mb-4 mx-auto" />
                <h3 className="font-semibold text-slate-800 text-xl mb-2">
                  Missed Opportunities
                </h3>
                <p className="text-slate-600">
                  Fixing just a few mistakes can dramatically increase interviews.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-16 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
              Resume Mistakes FAQ
            </h2>

            <div className="space-y-6 text-left">
              {[
                {
                  q: "Do resume mistakes really affect interview chances?",
                  a:
                    "Yes. Recruiters spend only 6–8 seconds scanning each resume. Small mistakes significantly reduce your chance of passing the first screening.",
                },
                {
                  q: "Should I tailor every resume?",
                  a:
                    "You don&apos;t need to rebuild it from scratch, but you should adjust keywords and achievements based on each job description.",
                },
                {
                  q: "What is the fastest way to fix my resume?",
                  a:
                    "Use AIOffer.me to upload your resume + job description. It identifies missing keywords, rewrites weak bullets, improves clarity, and ensures ATS compatibility.",
                },
              ].map((item, index) => (
                <details
                  key={index}
                  className="group border-b border-gray-200 pb-4"
                >
                  <summary className="cursor-pointer text-lg font-medium text-gray-800 flex justify-between items-center hover:text-indigo-600">
                    {item.q}
                    <FaChevronDown className="text-indigo-600 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="text-gray-600 mt-3">{item.a}</p>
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