'use client';
import SubscriptionPlans from "@/components/SubscriptionPlans";
import Loading from '@/components/Loading';
import { useState } from 'react';

export default function Pricing() {
    const [isLoading, setIsLoading] = useState(false);

    const handleProcessStart = () => {
        setIsLoading(true);
    };

    const handleProcessEnd = () => {
        setIsLoading(false);
    };

    if (isLoading) {
        return <Loading message="Redirecting..." />;
    };


    return (
    <div className="bg-gradient-to-b from-indigo-50 via-sky-50 to-white min-h-screen">
        <SubscriptionPlans onProcessStart={handleProcessStart} onProcessEnd={handleProcessEnd}/>
    </div>);
}