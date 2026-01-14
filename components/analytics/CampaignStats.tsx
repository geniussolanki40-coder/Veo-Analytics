'use client';

import { TrendingUp, TrendingDown, Users, MapPin, Award, Target } from 'lucide-react';

interface StatCardProps {
    title: string;
    value: string;
    change: number;
    icon: React.ReactNode;
    color: string;
}

function StatCard({ title, value, change, icon, color }: StatCardProps) {
    const isPositive = change >= 0;
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-sm text-gray-500 font-medium">{title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
                </div>
                <div className={`p-2 rounded-lg ${color}`}>
                    {icon}
                </div>
            </div>
            <div className={`flex items-center gap-1 mt-3 text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                <span className="font-medium">{isPositive ? '+' : ''}{change}%</span>
                <span className="text-gray-500">vs last month</span>
            </div>
        </div>
    );
}

export default function CampaignStats() {
    const stats = [
        {
            title: 'Total Constituencies',
            value: '543',
            change: 0,
            icon: <MapPin className="w-5 h-5 text-white" />,
            color: 'bg-indigo-500',
        },
        {
            title: 'Voter Contacts Made',
            value: '2.4M',
            change: 12.5,
            icon: <Users className="w-5 h-5 text-white" />,
            color: 'bg-green-500',
        },
        {
            title: 'Winnable Seats',
            value: '287',
            change: 8.2,
            icon: <Award className="w-5 h-5 text-white" />,
            color: 'bg-amber-500',
        },
        {
            title: 'Target Turnout',
            value: '68.4%',
            change: 3.1,
            icon: <Target className="w-5 h-5 text-white" />,
            color: 'bg-purple-500',
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
                <StatCard key={index} {...stat} />
            ))}
        </div>
    );
}
