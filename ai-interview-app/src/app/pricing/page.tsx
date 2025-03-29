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
        return <Loading message="Processing data..." />;
    };


    return (
    <div className="bg-gradient-to-br from-blue-100 to-purple-100 min-h-screen">
        <SubscriptionPlans onProcessStart={handleProcessStart} onProcessEnd={handleProcessEnd}/>
    </div>);
}