'use client';

import { Bell, User, ChevronDown } from 'lucide-react';
import { useCampaignStore } from '@/store/campaignStore';

const constituencies = [
    'Kangra',
    'Mandi',
    'Shimla',
    'Gurdaspur',
    'Amritsar',
    'Jalandhar',
    'Ludhiana',
    'Patiala',
    'Garhwal',
    'Almora'
];

export default function Header() {
    const { selectedConstituency, assemblyType, setConstituency, setAssemblyType } = useCampaignStore();

    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-40">
            {/* Title */}
            <h1 className="text-xl font-bold text-gray-900">Campaign Command Center</h1>

            {/* Filters */}
            <div className="flex items-center gap-6">
                {/* Constituency Selector */}
                <div className="flex flex-col">
                    <label className="text-xs font-medium text-gray-500 mb-1">Select Constituency</label>
                    <div className="relative">
                        <select
                            value={selectedConstituency || ''}
                            onChange={(e) => setConstituency(e.target.value)}
                            className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent min-w-[180px]"
                        >
                            {constituencies.map((c) => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                </div>

                {/* Assembly Type Selector */}
                <div className="flex flex-col">
                    <label className="text-xs font-medium text-gray-500 mb-1">Assembly Type</label>
                    <div className="relative">
                        <select
                            value={assemblyType}
                            onChange={(e) => setAssemblyType(e.target.value as 'lok_sabha' | 'vidhan_sabha')}
                            className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent min-w-[180px]"
                        >
                            <option value="lok_sabha">Lok Sabha</option>
                            <option value="vidhan_sabha">Vidhan Sabha</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                </div>

                {/* Right side icons */}
                <div className="flex items-center gap-4 ml-6">
                    <button className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>
                    <button className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                        V
                    </button>
                </div>
            </div>
        </header>
    );
}
