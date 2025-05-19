'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { getUserByEmail, updateUser } from '@/lib/userData';
import { analytics, logEvent } from '@/firebase';

const PaymentSuccessContent: React.FC = () => {
    const [result, setResult] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const searchParams = useSearchParams();
    const sessionId = searchParams.get('session_id');

    useEffect(() => {
        if (analytics) {
            logEvent(analytics, 'payment_success');
        }
        const processUserData = async () => {
            setIsProcessing(true);
            try {
                const response = await fetch('https://payment-111262394952.us-west2.run.app/get-checkout-session', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ sessionId: sessionId }),
                });

                console.log(sessionId);
    
                if (!response.ok) {
                    console.error('HTTP error:', response.status, response.statusText);
                    const errorText = await response.text();
                    console.error('Error response:', errorText);
                    setResult('error');
                }
    
                const responseBody = await response.json();

                if (responseBody.email && responseBody.lookup_key) {
                    getUserByEmail(responseBody.email).then(async (existingUser) => {
                        if (existingUser && responseBody.lookup_key == 'aioffer-me-one-week-usd') {
                            await updateUser(existingUser.id, 200);
                            setResult('success');       
                        } else if (existingUser && responseBody.lookup_key == 'aioffer-me-one-month-usd') {
                            await updateUser(existingUser.id, 500); 
                            setResult('success');      
                        }
                    });
                }
            } catch (error) {
                console.error('Error processing payment:', error);
                setResult('error');
                
            } finally {
                setIsProcessing(false);
            }
        }
        processUserData();
    }, []);

  return (
    (isProcessing || result == '') ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '80vh' }}>
        {(
            <div style={{ border: '4px solid #f3f3f3', borderTop: '4px solid #3498db', borderRadius: '50%', width: '50px', height: '50px', animation: 'spin 2s linear infinite' }}></div>
        )}
        <p style={{ marginTop: '16px', color: 'gray' }}>{"Redirecting, please don't close the window"}</p>

        <style jsx global>{`
            @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
            }
        `}</style>
        </div>
    ) : (
        result == 'success' ? (

            <div className="flex flex-col items-center justify-start min-h-screen">
            <div className="text-green-500 text-6xl mb-4 mt-50">
              {/* Replace with a success icon from a library like react-icons */}
              {/* Example using react-icons: */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-16 h-16"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
      
            </div>
            <p className="text-2xl font-semibold mb-6">Payment Successful!</p>
            
            <div className="mt-8">
                <button
                onClick={() => window.location.href = "/interview-information"}
                className="bg-green-600 hover:bg-green-700 mb-3 text-white font-semibold py-3 px-6 rounded-full shadow-md transition-colors duration-300"
                >
                Start Interview
                </button>
                <button
                onClick={() => window.location.href = "/resume-information"}
                className="bg-blue-600 hover:bg-blue-700 mt-3 text-white font-semibold py-3 px-6 rounded-full shadow-md transition-colors duration-300"
                >
                Tailor My Resume
                </button>
            </div>
        </div>
        ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '80vh' }}>
                <p style={{ color: 'gray'}}>Error, please contact support@olitech.org</p>
            </div>
        )
    )
  );
};

const PaymentSuccess = () => {
    return (
        <Suspense>
            <PaymentSuccessContent />
        </Suspense>
    );
}

export default PaymentSuccess;