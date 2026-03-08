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
        <title>
          10 Common Resume Mistakes That Cost You Interviews | AIOffer.me
        </title>

        <meta
          name="description"
          content="Avoid these 10 common resume mistakes that stop recruiters and ATS from shortlisting you. Learn how to fix vague bullet points, poor formatting, missing keywords, and more."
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
          content="Learn the most common resume mistakes and how to fix them fast using AI."
        />
        <meta
          property="og:url"
          content="https://aioffer.me/blog/resume-mistakes-that-reduce-interview-chances"
        />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />
        <meta name="twitter:title" content="10 Common Resume Mistakes That Cost You Interviews | AIOffer.me" />
        <meta name="twitter:description" content="Learn the most common resume mistakes and how to fix them fast using AI." />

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
              datePublished: "2025-03-01",
              dateModified: "2025-03-08",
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
                      "Yes. Complex formatting, tables, columns, and unusual fonts often confuse ATS systems, causing important content to be ignored.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How can I fix resume mistakes quickly?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text:
                      "Use AI tools like AIOffer.me to identify missing keywords, improve structure, rewrite weak bullet points, and ensure ATS compatibility.",
                  },
                },
              ],
            }),
          }}
        />
      </Head>

      <div className="bg-gradient-to-br from-indigo-50 via-sky-50 to-white min-h-screen flex flex-col">
        <header className="p-6">
          <h1 hidden>10 Common Resume Mistakes That Reduce Your Interview Chances</h1>
        </header>

        {/* HERO */}
        <main className="flex-grow flex items-center justify-center px-4 py-8">
          <div className="max-w-3xl text-center">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-6">
              10 Common Resume Mistakes That Reduce Your Interview Chances
            </h1>
            <p className="text-lg text-slate-700 mb-8">
              Recruiters and AI screening tools reject thousands of resumes every
              day for the same predictable, avoidable mistakes. Fix these issues,
              and your chances of landing interviews increase dramatically.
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
            <article className="prose prose-lg max-w-none prose-headings:text-slate-900 prose-p:text-slate-700">

              {/* 1 */}
              <h2 className="text-3xl font-semibold mt-10">
                1. Weak, Vague Bullet Points
              </h2>
              <p>
                Bullet points like “Assisted with reporting” or “Worked on marketing tasks”
                tell recruiters almost nothing about your real contributions. In a hiring
                process where recruiters skim each resume for just a few seconds, unclear
                bullets make your achievements invisible.
              </p>
              <p>
                Strong bullet points clearly show what you did, how you did it, and what
                the result was. The goal is to demonstrate measurable value—not just
                responsibilities.
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Use a simple pattern: Action → Task → Result</li>
                <li>Include metrics or percentages whenever possible</li>
                <li>Write with ownership: avoid “helped,” “supported,” “involved in”</li>
              </ul>
              <p>
                Example upgrade: “Helped with monthly reports” → “Automated monthly
                reporting in Excel, reducing preparation time by 30% and improving team
                decision-making speed.”
              </p>

              {/* 2 */}
              <h2 className="text-3xl font-semibold mt-10">
                2. No Keywords from the Job Description
              </h2>
              <p>
                Recruiters and ATS tools scan resumes for alignment with the job
                description. If your resume uses completely different terminology—even
                if you have the experience—you may get filtered out automatically.
              </p>
              <p>
                Matching keywords doesn&apos;t mean copying the job ad. It means using the same
                vocabulary so the system recognizes you as relevant.
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Use the exact titles of tools and technologies (e.g., “SQL”, “Figma”)</li>
                <li>Place the most relevant keywords in your summary, skills, and bullets</li>
                <li>Mirror role-specific phrases that appear multiple times in the JD</li>
              </ul>
              <p>
                With AI screeners comparing your resume to the JD, keyword alignment is
                essential for getting shortlisted.
              </p>

              {/* 3 */}
              <h2 className="text-3xl font-semibold mt-10">
                3. Overly Complex Formatting
              </h2>
              <p>
                Multi-column layouts, icons, text boxes, charts, and decorative elements
                break easily in ATS systems. When the parser can&apos;t extract your content,
                your resume may appear blank or incomplete to the recruiter.
              </p>
              <p>
                Simple formatting improves both readability and compatibility across
                devices and ATS tools.
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Use a clean single-column layout for the main content</li>
                <li>Avoid tables and text inside shapes for key sections</li>
                <li>Stick to standard fonts, sizes, and consistent spacing</li>
              </ul>
              <p>
                A resume can still be visually appealing without sacrificing ATS safety.
              </p>

              {/* 4 */}
              <h2 className="text-3xl font-semibold mt-10">
                4. Job Descriptions Instead of Achievements
              </h2>
              <p>
                Many resumes repeat generic job descriptions rather than showcasing real
                achievements. Recruiters already know what a Software Engineer, Analyst,
                or Manager does—they want to know what YOU achieved in those roles.
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Focus on improvements you made, not tasks you were assigned</li>
                <li>Show results, not duties (“increased”, “reduced”, “improved”)</li>
                <li>Highlight contributions that were unique to you or your approach</li>
              </ul>
              <p>
                Achievement-driven resumes outperform responsibility-driven resumes every
                time.
              </p>

              {/* 5 */}
              <h2 className="text-3xl font-semibold mt-10">
                5. Not Tailoring to the Role
              </h2>
              <p>
                Sending one generic resume to every job usually leads to rejection.
                Tailoring signals relevance and improves your match score in ATS systems.
              </p>
              <p>
                You don’t need to rebuild your resume from scratch for every role, but you
                should adjust what you emphasize.
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Reorder bullet points to prioritize achievements relevant to the role</li>
                <li>Adjust your skills section to highlight must-have requirements</li>
                <li>Use a targeted headline or summary aligned with the job title</li>
              </ul>
              <p>
                Even 5–10 minutes of tailoring per application can noticeably increase your
                interview rate.
              </p>

              {/* 6 */}
              <h2 className="text-3xl font-semibold mt-10">
                6. Unclear Career Story
              </h2>
              <p>
                A strong resume tells a clear story of growth and direction. When your
                timeline looks random or inconsistent, recruiters may struggle to
                understand your career path or what you want next.
              </p>
              <p>
                You don&apos;t need a perfectly linear background, but you do need a coherent
                narrative.
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Use your summary to clarify who you are and what roles you&apos;re targeting</li>
                <li>Briefly address major gaps or career shifts if they might raise questions</li>
                <li>Show progression in responsibility, scope, or impact over time</li>
              </ul>
              <p>
                The clearer your story, the easier it is for recruiters to see where you
                fit in their team.
              </p>

              {/* 7 */}
              <h2 className="text-3xl font-semibold mt-10">
                7. Long Paragraphs No One Reads
              </h2>
              <p>
                Recruiters skim resumes—they don&apos;t read dense text blocks. Long
                paragraphs bury your achievements and make it harder to spot key
                information quickly.
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Use bullet points instead of long paragraphs in experience sections</li>
                <li>Keep each bullet focused on one main idea or result</li>
                <li>Use white space and consistent spacing to improve readability</li>
              </ul>
              <p>
                A resume should be scannable in under 10 seconds. Make your best content
                impossible to miss.
              </p>

              {/* 8 */}
              <h2 className="text-3xl font-semibold mt-10">
                8. Typos and Inconsistent Formatting
              </h2>
              <p>
                Small errors can signal carelessness—especially in roles that require
                precision. Consistency in formatting is part of the first impression you
                create.
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Keep font sizes and styles consistent across all sections</li>
                <li>Use a single date format for all roles (e.g., “Jan 2022 – Mar 2024”)</li>
                <li>Check alignment, bullet styles, and spacing for uniformity</li>
              </ul>
              <p>
                A polished resume builds trust before the interview even begins.
              </p>

              {/* 9 */}
              <h2 className="text-3xl font-semibold mt-10">
                9. Missing Impact Numbers
              </h2>
              <p>
                Numbers make your achievements concrete. Without metrics, recruiters
                can&apos;t gauge the scale or significance of your work.
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Use percentages (e.g., “reduced errors by 40%”)</li>
                <li>Use volume metrics (e.g., “served 200+ customers monthly”)</li>
                <li>Use time savings (e.g., “cut processing time from 5 hours to 1”)</li>
              </ul>
              <p>
                Even approximate numbers are dramatically more persuasive than none at all.
              </p>

              {/* 10 */}
              <h2 className="text-3xl font-semibold mt-10">
                10. No Clear Skills Section
              </h2>
              <p>
                Recruiters frequently scan the skills section first. If it&apos;s missing or
                poorly structured, they may miss your core capabilities entirely.
              </p>
              <p>
                A clear skills section helps both ATS and humans quickly understand your
                strengths.
              </p>
              <ul className="list-disc pl-6 mb-6">
                <li>Group skills into categories (e.g., “Technical”, “Tools”, “Soft Skills”)</li>
                <li>Avoid long, uncurated lists of everything you&apos;ve ever touched</li>
                <li>Make sure your skills reflect what the job description emphasizes</li>
              </ul>
              <p>
                A focused skills section works as a quick snapshot of your fit for the
                role, backed by evidence in your experience section.
              </p>

              <div className="mt-12 flex flex-col items-center">
                <button
                  onClick={startOptimizing}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-10 rounded-full text-lg transition mb-3"
                >
                  Improve My Resume With AI
                </button>
                <p className="text-slate-500 text-sm">
                  Upload your resume & JD — get instant AI-generated improvements.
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
                <h3 className="font-semibold text-xl mb-2">ATS Rejections</h3>
                <p className="text-slate-600">
                  Formatting or missing keywords can cause instant rejection.
                </p>
              </div>

              <div className="text-center">
                <FaUserTimes className="text-4xl text-red-500 mb-4 mx-auto" />
                <h3 className="font-semibold text-xl mb-2">
                  Lost Recruiter Interest
                </h3>
                <p className="text-slate-600">
                  Long paragraphs & vague bullets make your resume skippable.
                </p>
              </div>

              <div className="text-center">
                <FaExclamationTriangle className="text-4xl text-yellow-500 mb-4 mx-auto" />
                <h3 className="font-semibold text-xl mb-2">
                  Misaligned Messaging
                </h3>
                <p className="text-slate-600">
                  If your resume doesn&apos;t mirror the job description, you appear unqualified.
                </p>
              </div>

              <div className="text-center">
                <FaTimesCircle className="text-4xl text-purple-500 mb-4 mx-auto" />
                <h3 className="font-semibold text-xl mb-2">
                  Missed Opportunities
                </h3>
                <p className="text-slate-600">
                  Fixing just a few mistakes can significantly increase interviews.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-16 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center mb-12">
              Resume Mistakes FAQ
            </h2>

            <div className="space-y-6">
              {[
                {
                  q: "Do resume mistakes really affect interview chances?",
                  a:
                    "Yes. Recruiters spend only 6–8 seconds scanning resumes. Small mistakes significantly reduce your chance of passing the first screening.",
                },
                {
                  q: "Should I tailor every resume?",
                  a:
                    "You don&apos;t need to rewrite everything, but you should adjust keywords and achievements to match each job description.",
                },
                {
                  q: "What is the fastest way to fix my resume?",
                  a:
                    "Use AIOffer.me to upload your resume and job description. It instantly detects missing keywords, rewrites weak bullet points, and improves ATS compatibility.",
                },
              ].map((item, index) => (
                <details key={index} className="group border-b pb-4">
                  <summary className="cursor-pointer text-lg font-medium flex justify-between items-center hover:text-indigo-600">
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