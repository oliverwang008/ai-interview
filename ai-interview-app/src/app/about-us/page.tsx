'use client';
import React from 'react';
import { useState, useEffect } from 'react';
import { auth } from '@/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import Head from 'next/head';

const AboutUsPage = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (auth) {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
      });

      return () => unsubscribe();
    }
  }, []);

  return (
    <>
    <Head>
      <title>About Us | AIOffer.me — AI Resume & Mock Interview Platform</title>
      <meta
        name="description"
        content="Learn about AIOffer.me — our mission to democratize career preparation with AI-powered resume tailoring and realistic mock interview coaching for every job seeker."
      />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href="https://aioffer.me/about-us" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content="About AIOffer.me | AI Career Preparation Platform" />
      <meta
        property="og:description"
        content="AIOffer.me was built to help every job seeker put their best foot forward — with AI-powered resume tailoring and personalized mock interview coaching."
      />
      <meta property="og:url" content="https://aioffer.me/about-us" />
      <meta name="twitter:title" content="About AIOffer.me | AI Career Preparation Platform" />
      <meta
        name="twitter:description"
        content="AIOffer.me was built to help every job seeker put their best foot forward — with AI-powered resume tailoring and personalized mock interview coaching."
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'AIOffer.me',
            url: 'https://aioffer.me',
            logo: 'https://aioffer.me/AIOffer-me.png',
            description:
              'AI-powered career preparation platform offering resume tailoring and mock interview coaching for job seekers.',
            contactPoint: {
              '@type': 'ContactPoint',
              email: 'support@olitech.org',
              contactType: 'Customer Support',
            },
          }),
        }}
      />
    </Head>
    <div className="container mx-auto py-12 px-6 md:px-12 lg:px-24">
      <section className="mb-12">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          {`About AIOffer.me`}
        </h1>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          {`Welcome to AIOffer.me! We're passionate about empowering job seekers
          with innovative AI-powered tools to help them succeed in their career
          journeys. In today's competitive landscape, standing out and feeling
          prepared are more crucial than ever. That's why we've developed a
          platform that leverages the power of artificial intelligence to provide
          you with personalized mock interview experiences and tailored resume
          advice.`}
        </p>
        <p className="text-lg text-gray-700 leading-relaxed">
          {`Our mission is to democratize access to effective career preparation
          resources. We believe that everyone deserves the opportunity to put
          their best foot forward when applying for jobs, and our AI-driven
          solutions are designed to help you build confidence, refine your
          interview skills, and craft compelling resumes that get noticed.`}
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
          {`Our Story`}
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          {`AIOffer.me was born from the frustration of seeing talented individuals
          underperform in interviews or have their skills overlooked due to
          generic resumes. Our founders, a team of tech enthusiasts and career
          coaching experts, recognized the potential of AI to bridge this gap.
          They envisioned a platform that could provide personalized feedback and
          guidance at scale, making high-quality career preparation accessible to
          everyone.`}
        </p>
        <p className="text-lg text-gray-700 leading-relaxed">
          {`We started with the idea of generating realistic mock interview
          scenarios based on specific job descriptions and candidate resumes.
          Seeing the positive impact this had on our early users, we expanded our
          vision to include AI-powered resume customization. Our goal is to
          continuously evolve our platform, incorporating the latest advancements
          in AI to provide you with the most effective tools for your job search.`}
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
          {`Our Core Values`}
        </h2>
        <ul className="list-disc list-inside text-lg text-gray-700 leading-relaxed">
          <li className="mb-2">
            <strong>{`Empowerment:`}</strong> {`We strive to empower job seekers with the
            knowledge and tools they need to succeed.`}
          </li>
          <li className="mb-2">
            <strong>{`Innovation:`}</strong> {`We are committed to leveraging cutting-edge AI
            technology to deliver effective and personalized solutions.`}
          </li>
          <li className="mb-2">
            <strong>{`Accessibility:`}</strong> {`We believe that high-quality career
            preparation should be accessible to everyone, regardless of their
            background or resources.`}
          </li>
          <li className="mb-2">
            <strong>{`User-Centricity:`}</strong> {`We prioritize the needs and feedback
            of our users, continuously working to improve their experience.`}
          </li>
          <li>
            <strong>{`Integrity:`}</strong> {`We are committed to transparency and ethical
            practices in everything we do.`}
          </li>
        </ul>
      </section>

      <section className="text-center">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
          {`Ready to Get Started?`}
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          {`Join AIOffer.me today and take the first step towards acing your
          interviews and crafting a resume that shines!`}
        </p>
        {user ? (
          <div>
            <a
              href="/resume-home" // Replace with your actual resume home page link
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-full text-lg transition duration-300 mr-3"
            >
              {`Enhance My Resume`}
            </a>
            <a
              href="/interview-information" // Replace with your actual interview information page link
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-full text-lg transition duration-300 ml-3"
            >
              {`Start Mock Interview`}
            </a>
          </div>
        ) : (
          <a
            href="/login" // Replace with your actual login page link
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-full text-lg transition duration-300"
          >
            {`Sign Up Now`}
          </a>
        )}
      </section>
    </div>
    </>
  );
};

export default AboutUsPage;