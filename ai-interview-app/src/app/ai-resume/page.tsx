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
        router.push('/resume-information')
      } else {
        router.push('/login');
      }
  }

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
      <meta property="og:title" content="AI Resume Builder | Tailor Your Resume Instantly" />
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
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "AIOffer.me",
            "url": "https://aioffer.me",
            "logo": "https://aioffer.me/AIOffer-me.png",
          })
        }}
      />
      <script
        id="resume-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "How does the AI improve my resume?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Our AI compares your resume against target job descriptions, identifies gaps and weak phrasing, and optimizes wording and keywords to align with recruiter and ATS expectations."
                }
              },
              {
                "@type": "Question",
                "name": "Can I upload my existing resume in any format?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. PDF, DOCX, and text are supported. The AI extracts your content while preserving your layout where possible."
                }
              },
              {
                "@type": "Question",
                "name": "Does it work for all industries and roles?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Absolutely. The AI adapts tone and terminology for tech, marketing, finance, healthcare, design, and more."
                }
              },
              {
                "@type": "Question",
                "name": "How accurate is the AI tailoring for each job description?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "It analyzes each posting line-by-line, mapping required skills and keywords to your content to produce a precise match."
                }
              },
              {
                "@type": "Question",
                "name": "Will the AI completely rewrite my resume?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. It enhances your existing content for clarity, impact, and relevance while keeping your authentic achievements."
                }
              },
              {
                "@type": "Question",
                "name": "Is my data secure when I upload my resume?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Files are processed securely and never shared with third parties. You can delete your data at any time."
                }
              },
              {
                "@type": "Question",
                "name": "Can I generate multiple tailored resumes for different jobs?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Upload multiple job descriptions and the AI creates a customized resume for each—saving hours of manual editing."
                }
              },
              {
                "@type": "Question",
                "name": "How is this different from using ChatGPT for resume edits?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "This tool uses resume-specific models optimized for relevance, readability, and ATS scoring rather than general chat output."
                }
              }
            ]
          })
        }}
      />
    </Head>
    <div className="flex flex-col items-center p-8 space-y-16">

      {/* Hero Section */}
      <section className="text-center max-w-4xl space-y-4">
        <h1 className="text-4xl font-bold">Save Time with AI-Powered Resume Customization</h1>
        <p className="text-lg text-gray-600">
          Tired of spending hours customizing your resume for every opportunity?
          Instantly tailor your resume for different job applications with the power of AI. Make every application stand out — without the extra work.
        </p>
        <button onClick={enhanceResume} className="mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700">
          Try It Free
        </button>
      </section>

      {/* How It Works Section */}
      <section className="w-full max-w-5xl">
        <div className="flex flex-col md:flex-row items-center">
            <img
            src="/resume-flow.png"
            alt="How AI Enhances Your Resume"
            className="mb-10 w-full max-w-xl object-contain"
            />
            <img
            src="/resume-compare.png"
            alt="How AI Enhances Your Resume"
            className="mb-10 w-full max-w-lg object-contain"
            />
        </div>
        <h2 className="text-3xl font-bold text-center mb-10">How It Works</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="text-5xl">📄</div>
            <h3 className="text-xl font-semibold">Upload Your Resume</h3>
            <p className="text-gray-600">Start by uploading your existing resume — no need to rewrite from scratch.</p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="text-5xl">📝</div>
            <h3 className="text-xl font-semibold">Provide Job Descriptions</h3>
            <p className="text-gray-600">Submit one or multiple job descriptions you are targeting. Our AI gets to work instantly.</p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="text-5xl">⚡</div>
            <h3 className="text-xl font-semibold">Receive Tailored Resumes</h3>
            <p className="text-gray-600">Get perfectly customized resumes for each job — saving you hours of manual editing.</p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="text-center max-w-2xl space-y-6">
        <h2 className="text-3xl font-bold">Simplify Your Job Applications</h2>
        <p className="text-lg text-gray-600">
          Stop wasting time rewriting resumes. Let our AI enhance and tailor your resume for every opportunity — faster, smarter, and effortlessly.
        </p>
        <button onClick={enhanceResume} className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700">
          Start Enhancing Now
        </button>
      </section>
      <section className="bg-white py-16 border-t border-gray-200 w-full">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6 text-left">
            {[
              {
                q: "How does the AI improve my resume?",
                a: "Our AI scans your resume and compares it against your target job descriptions to identify skill gaps, weak phrasing, and missing keywords. It then rewrites and optimizes each section so your resume aligns perfectly with what recruiters and ATS systems are looking for."
              },
              {
                q: "Can I upload my existing resume in any format?",
                a: "Yes. You can upload resumes in PDF, DOCX, or text formats. The AI automatically extracts your content while keeping your original structure and layout intact."
              },
              {
                q: "Does it work for all industries and roles?",
                a: "Absolutely. Whether you’re applying for roles in tech, marketing, finance, healthcare, or design, our AI adapts its language and tone to match your industry’s expectations."
              },
              {
                q: "How accurate is the AI tailoring for each job description?",
                a: "Very accurate — the AI analyzes every job posting line-by-line, mapping required skills, experience, and keywords to your resume content. The result is a resume precisely customized to each position."
              },
              {
                q: "Will the AI completely rewrite my resume?",
                a: "No. It enhances your existing content — refining word choice, phrasing, and formatting for clarity and impact — while keeping your authentic experience and achievements intact."
              },
              {
                q: "Is my data secure when I upload my resume?",
                a: "Yes. All uploaded files are encrypted and processed securely. Your data is never shared with third parties and can be deleted from your account at any time."
              },
              {
                q: "Can I generate multiple tailored resumes for different jobs?",
                a: (
                  <>
                    Definitely. You can upload multiple job descriptions, and the AI will produce a customized resume for each one.
                    This saves hours compared to manual editing. Explore this feature on the{" "}
                    <span
                      onClick={() => router.push('/pricing')}
                      className="text-blue-600 hover:underline cursor-pointer"
                    >
                      Pro plan
                    </span>
                    .
                  </>
                )
              },
              {
                q: "How is this different from using ChatGPT for resume edits?",
                a: "Unlike general AI chat tools, our system has a resume-specific engine trained on real recruiter data and job-matching models. It doesn’t just generate text — it optimizes for relevance, readability, and ATS scoring."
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

export default AiResumeEnhancementLandingPage;