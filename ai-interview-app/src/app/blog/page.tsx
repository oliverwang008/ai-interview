'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaRobot, FaCheckCircle, FaUsers, FaLightbulb, FaFileAlt } from 'react-icons/fa';
import { onAuthStateChanged, User } from '@firebase/auth';
import { auth } from '@/firebase';
import { analytics, logEvent } from '@/firebase';
import Head from 'next/head';

const BlogIndexPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  const articles = [
    {
      slug: 'why-ai-is-important-in-the-job-market',
      title: 'Why AI Is Becoming Essential in the Job Market',
      description:
        'How AI is changing resume screening, interviews, and the skills candidates need to stay competitive.',
      icon: <FaRobot className="text-3xl text-blue-600 mb-3" />,
    },
    {
      slug: 'how-ai-is-changing-job-interviews',
      title: 'How AI Is Changing Job Interviews (and How to Prepare)',
      description:
        'From AI-generated questions to automated scoring, here’s how interviews are evolving and what candidates can do to keep up.',
      icon: <FaRobot className="text-3xl text-indigo-500 mb-3" />,
    },
    {
      slug: 'ai-behavioral-interview-practice',
      title: 'AI Behavioral Interview Practice: Train Like It’s the Real Thing',
      description:
        'Use AI to simulate behavioural interviews, refine your STAR stories, and get feedback before speaking to a real hiring manager.',
      icon: <FaRobot className="text-3xl text-blue-500 mb-3" />,
    },
    {
      slug: 'behavioural-interview-star-method',
      title: 'Mastering the STAR Method for Behavioural Interviews',
      description:
        'A practical breakdown of Situation–Task–Action–Result with examples you can adapt for your own interviews.',
      icon: <FaLightbulb className="text-3xl text-yellow-400 mb-3" />,
    },
    {
      slug: 'mock-interview-guide',
      title: 'Mock Interview Guide: Turn Practice Into Offers',
      description:
        'How to run effective mock interviews, what to focus on, and how AI tools like AIOffer.me can level up your practice.',
      icon: <FaUsers className="text-3xl text-purple-500 mb-3" />,
    },
    {
      slug: 'ats-friendly-resume-guide',
      title: 'ATS-Friendly Resume Guide: Beat the Bots, Impress Recruiters',
      description:
        'Learn how Applicant Tracking Systems work and how to format your resume so it passes automated filters and looks great to humans.',
      icon: <FaFileAlt className="text-3xl text-blue-600 mb-3" />,
    },
    {
      slug: 'ats-resume-optimization',
      title: 'AI & ATS Resume Optimization: Match More Roles Automatically',
      description:
        'Use AI to align your resume with job descriptions, add the right keywords, and avoid common ATS formatting issues.',
      icon: <FaCheckCircle className="text-3xl text-emerald-500 mb-3" />,
    },
    {
      slug: 'how-to-tailor-your-resume-to-any-job-description',
      title: 'How to Tailor Your Resume to Any Job Description in Minutes',
      description:
        'A step-by-step process (with examples) for customising your resume so every application feels written just for that role.',
      icon: <FaFileAlt className="text-3xl text-indigo-500 mb-3" />,
    },
    {
      slug: 'how-to-customize-your-resume-for-multiple-roles',
      title: 'How to Customize Your Resume for Multiple Roles',
      description:
        'Applying to PM, data, and marketing roles at once? Learn how to build reusable resume “bases” you can tweak quickly for each path.',
      icon: <FaFileAlt className="text-3xl text-slate-600 mb-3" />,
    },
    {
      slug: 'resume-mistakes-that-reduce-interview-chances',
      title: 'Resume Mistakes That Quietly Kill Your Interview Chances',
      description:
        'From vague bullet points to missing metrics, here are the subtle resume issues that make recruiters move on.',
      icon: <FaCheckCircle className="text-3xl text-red-500 mb-3" />,
    },
    {
      slug: 'resume-mistakes-to-avoid',
      title: 'Resume Mistakes to Avoid in 2025',
      description:
        'A concise checklist of formatting, content, and AI-era mistakes to avoid so your resume stays clear and professional.',
      icon: <FaFileAlt className="text-3xl text-orange-500 mb-3" />,
    },
    {
      slug: 'employer-ai-hiring',
      title: 'What Employers Really Think About AI When Hiring',
      description:
        'What hiring managers value, what they worry about, and how to present yourself in an AI-driven hiring process.',
      icon: <FaUsers className="text-3xl text-purple-500 mb-3" />,
    },
  ];

  useEffect(() => {
    if (analytics) {
      logEvent(analytics, 'blog_index_view');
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
      logEvent(analytics, 'cta_click_blog_index');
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
        <title>AI Job Search & Interview Blog | AIOffer.me</title>
        <meta
          name="description"
          content="Explore AI-powered job search guides from AIOffer.me. Learn how employers use AI, how to optimise your resume for ATS, and how to prepare for modern interviews."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://aioffer.me/blog" />

        {/* Open Graph / Twitter */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="AI Job Search & Interview Blog | AIOffer.me" />
        <meta
          property="og:description"
          content="Articles on AI in hiring, resume optimisation, and interview preparation to help you stand out in a modern job market."
        />
        <meta property="og:url" content="https://aioffer.me/blog" />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />
        <meta property="og:site_name" content="AIOffer.me" />
        <meta name="twitter:title" content="AI Job Search & Interview Blog | AIOffer.me" />
        <meta
          name="twitter:description"
          content="Explore AI-powered job search guides from AIOffer.me. Learn how employers use AI, how to optimise your resume for ATS, and how to prepare for modern interviews."
        />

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

        {/* Structured Data: CollectionPage for Blog */}
        <script
          id="blog-collection-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'CollectionPage',
              name: 'AIOffer.me Blog',
              url: 'https://aioffer.me/blog',
              about: 'AI-powered job search, resumes, and interview preparation.',
            }),
          }}
        />
      </Head>

      <div className="bg-gradient-to-b from-indigo-50 via-sky-50 to-white min-h-screen">
        {/* Header */}
        <header className="p-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800" hidden>
            AIOffer.me Blog
          </h1>
        </header>

        {/* Hero */}
        <main className="px-4 pt-4 pb-10">
          <div className="max-w-4xl mx-auto text-center mb-10">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
              AIOffer.me Blog
            </h1>
            <p className="text-lg text-gray-700 mb-6">
              Learn how AI is transforming hiring—and how to use it to your advantage.
              From ATS-optimised resumes to interview prep, these guides help you get
              ready for the modern job market.
            </p>
            <button
              onClick={startWithAI}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full text-lg transition duration-300"
            >
              Start AI-Powered Interview Prep
            </button>
          </div>

          {/* Articles Grid */}
          <section className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {articles.map((article) => (
                <div
                  key={article.slug}
                  className="bg-white rounded-2xl shadow-md p-6 flex flex-col justify-between hover:shadow-lg transition-shadow"
                >
                  <div>
                    {article.icon}
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">
                      {article.title}
                    </h2>
                    <p className="text-gray-700 mb-4">{article.description}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <Link
                      href={`/blog/${article.slug}`}
                      className="text-blue-600 font-medium hover:underline"
                    >
                      Read article
                    </Link>
                    <FaLightbulb className="text-yellow-400" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default BlogIndexPage;