'use client';
import Head from 'next/head';
import SubscriptionPlans from "@/components/SubscriptionPlans";
import Loading from '@/components/Loading';
import { useState } from 'react';

const pricingSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'AIOffer.me Pricing',
  url: 'https://aioffer.me/pricing',
  description:
    'Flexible pricing plans for AI-powered resume tailoring and mock interview coaching. Start free, upgrade when you need more.',
  offers: [
    {
      '@type': 'Offer',
      name: 'Free',
      price: '0',
      priceCurrency: 'USD',
      description: 'Free trial interview and basic support.',
    },
    {
      '@type': 'Offer',
      name: 'One Week',
      price: '9',
      priceCurrency: 'USD',
      description: 'Full feature access for one week. One-time payment.',
    },
    {
      '@type': 'Offer',
      name: 'One Month',
      price: '29',
      priceCurrency: 'USD',
      description: 'Full feature access for one month with priority support.',
    },
  ],
};

export default function Pricing() {
  const [isLoading, setIsLoading] = useState(false);

  const head = (
    <Head>
      <title>Pricing — Free & Pro Plans | AIOffer.me</title>
      <meta
        name="description"
        content="Start free with AIOffer.me. Upgrade to unlock unlimited AI resume tailoring, personalized mock interviews, and priority support. Plans from $9."
      />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href="https://aioffer.me/pricing" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content="Pricing — Free & Pro Plans | AIOffer.me" />
      <meta
        property="og:description"
        content="Start free with AIOffer.me. Upgrade to unlock unlimited AI resume tailoring, personalized mock interviews, and priority support. Plans from $9."
      />
      <meta property="og:url" content="https://aioffer.me/pricing" />
      <meta name="twitter:title" content="Pricing — Free & Pro Plans | AIOffer.me" />
      <meta
        name="twitter:description"
        content="Start free with AIOffer.me. Upgrade to unlock unlimited AI resume tailoring and mock interview coaching. Plans from $9."
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchema) }}
      />
    </Head>
  );

  if (isLoading) {
    return (
      <>
        {head}
        <Loading message="Redirecting..." />
      </>
    );
  }

  return (
    <>
      {head}
      <div className="bg-gradient-to-b from-indigo-50 via-sky-50 to-white min-h-screen">
        <SubscriptionPlans
          onProcessStart={() => setIsLoading(true)}
          onProcessEnd={() => setIsLoading(false)}
        />
      </div>
    </>
  );
}
