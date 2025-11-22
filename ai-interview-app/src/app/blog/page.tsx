'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaRobot, FaUsers, FaLightbulb } from 'react-icons/fa';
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
      slug: 'employer-ai-hiring',
      title: 'What Employers Really Think About AI When Hiring',
      description:
        'What hiring managers value, what they worry about, and how to present yourself in an AI-driven hiring process.',
      icon: <FaUsers className="text-3xl text-purple-500 mb-3" />,
    },
    // Add more articles here as you create them
    // {
    //   slug: 'ai-resume-writing',
    //   title: 'How to Use AI to Write a Better Resume',
    //   description: 'Practical tips to make your CV both ATS-friendly and human-readable.',
    //   icon: <FaLightbulb className="text-3xl text-yellow-400 mb-3" />,
    // },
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