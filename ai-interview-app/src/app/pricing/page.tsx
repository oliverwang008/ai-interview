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
    <div className="mt-20">
        <SubscriptionPlans onProcessStart={handleProcessStart} onProcessEnd={handleProcessEnd}/>
    </div>);
}