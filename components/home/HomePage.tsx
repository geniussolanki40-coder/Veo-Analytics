'use client';

import { useCampaignStore } from '@/store/campaignStore';
import { MapPin, Users, TrendingUp, Award, Calendar, ArrowRight } from 'lucide-react';

// Quick stats for the dashboard
const quickStats = [
    { label: 'Total Constituencies', value: '543', icon: MapPin, color: 'bg-indigo-500' },
    { label: 'Active Workers', value: '12.4K', icon: Users, color: 'bg-green-500' },
    { label: 'Voter Contacts', value: '2.4M', icon: TrendingUp, color: 'bg-amber-500' },
    { label: 'Projected Wins', value: '287', icon: Award, color: 'bg-purple-500' },
];

// Recent activity mock data
const recentActivity = [
    { action: 'Survey completed', location: 'Shimla - Booth 45', time: '2 hours ago' },
    { action: 'Worker assigned', location: 'Mandi - Booth 12', time: '4 hours ago' },
    { action: 'Rally scheduled', location: 'Kangra', time: '1 day ago' },
    { action: 'Feedback received', location: 'Hamirpur - Booth 8', time: '2 days ago' },
];

interface HomePageProps {
    onNavigate: (tab: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
    const { userParty, selectedConstituency } = useCampaignStore();

    // Mock user data - in real app this would come from auth
    const userName = 'Campaign Manager';
    const userRole = 'State Coordinator';

    return (
        <div className="space-y-6">
            {/* Welcome Banner */}
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 rounded-2xl p-8 text-white shadow-lg">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        {/* Profile Picture */}
                        <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/30 shadow-lg">
                            <span className="text-3xl font-bold text-white">
                                {userName.charAt(0)}
                            </span>
                        </div>

                        <div>
                            <p className="text-indigo-200 text-sm font-medium">Welcome back,</p>
                            <h1 className="text-3xl font-bold">{userName}</h1>
                            <p className="text-indigo-200 mt-1">{userRole}</p>
                        </div>
                    </div>

                    <div className="text-right space-y-2">
                        {userParty && (
                            <div className="flex items-center gap-3 justify-end">
                                <span className="text-indigo-200 text-sm">Party:</span>
                                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                                    <img
                                        src={`/logos/${userParty}.png`}
                                        alt={userParty}
                                        className="w-8 h-8 object-contain"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = `/logos/${userParty}.svg`;
                                        }}
                                    />
                                    <span className="font-bold text-lg">{userParty}</span>
                                </div>
                            </div>
                        )}
                        {selectedConstituency && (
                            <div className="flex items-center gap-3 justify-end">
                                <span className="text-indigo-200 text-sm">Constituency:</span>
                                <span className="font-semibold bg-white/10 px-3 py-1 rounded-lg">
                                    {selectedConstituency}
                                </span>
                            </div>
                        )}
                        <div className="flex items-center gap-2 text-indigo-200 text-sm justify-end mt-2">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickStats.map((stat, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                            </div>
                            <div className={`p-3 rounded-xl ${stat.color}`}>
                                <stat.icon className="w-6 h-6 text-white" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Quick Actions */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-2 gap-3">
                        <button
                            onClick={() => onNavigate('map')}
                            className="flex items-center justify-between p-4 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors group"
                        >
                            <div className="flex items-center gap-3">
                                <MapPin className="w-5 h-5 text-indigo-600" />
                                <span className="font-medium text-indigo-900">View Map</span>
                            </div>
                            <ArrowRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => onNavigate('campaign')}
                            className="flex items-center justify-between p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors group"
                        >
                            <div className="flex items-center gap-3">
                                <TrendingUp className="w-5 h-5 text-green-600" />
                                <span className="font-medium text-green-900">Analytics</span>
                            </div>
                            <ArrowRight className="w-4 h-4 text-green-400 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => onNavigate('options')}
                            className="flex items-center justify-between p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors group"
                        >
                            <div className="flex items-center gap-3">
                                <Award className="w-5 h-5 text-purple-600" />
                                <span className="font-medium text-purple-900">Options</span>
                            </div>
                            <ArrowRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => onNavigate('settings')}
                            className="flex items-center justify-between p-4 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors group"
                        >
                            <div className="flex items-center gap-3">
                                <Users className="w-5 h-5 text-amber-600" />
                                <span className="font-medium text-amber-900">Team</span>
                            </div>
                            <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h2>
                    <div className="space-y-3">
                        {recentActivity.map((activity, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                <div>
                                    <p className="font-medium text-gray-900">{activity.action}</p>
                                    <p className="text-sm text-gray-500">{activity.location}</p>
                                </div>
                                <span className="text-xs text-gray-400">{activity.time}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Campaign Status */}
            {!userParty && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
                    <div className="flex items-start gap-4">
                        <div className="p-2 bg-amber-100 rounded-lg">
                            <Award className="w-6 h-6 text-amber-600" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-amber-800">Complete Your Setup</h3>
                            <p className="text-sm text-amber-700 mt-1">
                                Select your party in the Options tab to see personalized campaign projections and simulations.
                            </p>
                            <button
                                onClick={() => onNavigate('options')}
                                className="mt-3 px-4 py-2 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700 transition-colors"
                            >
                                Go to Options
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
