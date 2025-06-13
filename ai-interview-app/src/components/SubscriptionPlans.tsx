// src/components/SubscriptionPlans.tsx
'use client';
import { useState, useEffect } from 'react';
import { auth } from '../firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import TermsConditions from '@/components/TermsConditions';
import { analytics, logEvent } from '@/firebase';
//import { gtagSendEvent } from '@/lib/gtag-events';

interface Plan {
  name: string;
  oldPrice: string | null;
  price: string;
  lookup_key: string;
  features: string[];
}

interface SubscriptionPlansProps {
  onProcessStart: () => void;
  onProcessEnd: () => void;
}

const SubscriptionPlans = ({ onProcessStart, onProcessEnd }: SubscriptionPlansProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [plan, setPlan] = useState('');
  const router = useRouter(); // Initialize router

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const plans: Plan[] = 
  [
    {
      name: 'Free',
      oldPrice: null,
      price: '0',
      lookup_key: '',
      features: ['Free Trial Interview', 'Get Credit Upon Signup', 'Receive Basic Support'],
    },
    {
      name: 'One Week',
      oldPrice: '20',
      price: '9',
      lookup_key: 'aioffer-me-one-week-usd',
      features: ['One-Time Payment', 'Unlock Full Feature Access', 'Receive Basic Support'],
    },
    {
      name: 'One Month',
      oldPrice: '60',
      price: '29',
      lookup_key: 'aioffer-me-one-month-usd',
      features: ['One-Time Payment', 'Enjoy 25% Savings', 'Receive Priority Support'],
    },
  ];

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
  };

  const showTerms = async (plan: Plan) => {
    if (user) {
      setPlan(plan.lookup_key);
      setIsDialogOpen(true);
    } else {
      router.push('/login')
    }
  };

  const handleSubscribe = async (lookup_key: string) => {
    if (analytics) {
      logEvent(analytics, 'purchase!');
    }
    //gtagSendEvent('/checkout');
    if (user) {
      onProcessStart();
      try {
          const response = await fetch('https://payment-111262394952.us-west2.run.app/create-checkout-session', {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json',
              },
              body: JSON.stringify({ lookup_key: lookup_key, email: user.email }),
          });

          if (!response.ok) {
              console.error('HTTP error:', response.status, response.statusText);
              const errorText = await response.text();
              console.error('Error response:', errorText);
              return;
          }

          const session = await response.json();
          if (session.sessionUrl) {
              onProcessEnd();
              window.location.href = session.sessionUrl;
          } else {
              console.error('Stripe session creation failed');
              onProcessEnd();
          }
      } catch (error) {
          console.error('Error creating Stripe session:', error);
          onProcessEnd();
      }
    } else {
      router.push('/login')
    }

  };

  return (
    <div className="p-4 text-gray-900 ">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-left mb-8"> {/* Added mb-8 for spacing */}
          <p className="mt-10 text-3xl leading-10 font-extrabold tracking-tight sm:text-3xl">
          Invest in Your Future — Starting Today
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"> {/* Removed max-w-4xl to prevent double max width */}
          {plans.map((pkg, index) => (
            <div
              key={index}
              className={
                user && pkg.name == 'Free'
                  ? 'bg-gray-100 rounded-lg shadow-md p-6 border border-gray-200'
                  : 'bg-white rounded-lg shadow-md p-6 border border-gray-200'
              }
            >
              <h2 className="text-2xl font-semibold mb-4 text-center">
                {pkg.name}
              </h2>
              
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                {pkg.oldPrice && (
                  <div className="text-lg text-center mb-2" style={{ textDecoration: 'line-through', color: 'gray', marginRight: '8px' }}>
                    ${pkg.oldPrice}
                  </div>
                )}
                <div className="text-2xl font-bold text-center mb-2">${pkg.price}</div>
              </div>
              <ul className="list-none space-y-2">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-green-500 mr-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-8 text-center">
                {user && pkg.name === 'Free' ? 
                  ( <button
                      className="bg-gray-500 text-white font-bold py-2 px-4 rounded"
                      disabled
                      >
                        Already Subscribed
                    </button> )
                  : (
                  <button
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                    onClick={() => showTerms(pkg)}
                  >
                    {user && pkg.name !== 'Free'
                      ? "Upgrade to Premium"
                      : "Try It Now"
                    }
                    
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      {isDialogOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-md shadow-lg w-[500px]">
            <div className="overflow-y-auto max-h-[80vh]">
              <h2 className="text-gray-600 text-lg font-semibold mb-4">Terms and Conditions</h2>
              <TermsConditions />
              <br/>
              <div className="flex justify-between items-center">
                <button onClick={() => handleSubscribe(plan)} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                  Accept
                </button>
                <button onClick={handleCloseDialog} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded mr-2">
                  Decline
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubscriptionPlans;