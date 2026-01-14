'use client';

import { useState, useMemo } from 'react';
import { X, MapPin, ChevronDown, ChevronUp, Users, Clock, TrendingUp, Vote } from 'lucide-react';
import { useCampaignStore } from '@/store/campaignStore';

// Generate mock booth data for a constituency
function generateMockBooths(constituencyName: string, count: number) {
    const statuses: ('Stronghold' | 'Swing' | 'Opposition')[] = ['Stronghold', 'Swing', 'Opposition'];
    const booths = [];

    for (let i = 1; i <= count; i++) {
        // Use seeded random based on constituency name and booth number for consistency
        const seed = constituencyName.length + i;
        const status = statuses[seed % 3];
        const voters = 500 + ((seed * 137) % 1500);
        const turnout = 55 + ((seed * 23) % 30);
        booths.push({
            id: `${constituencyName}-${i}`,
            name: `Booth ${i} - ${constituencyName.slice(0, 10)}`,
            status,
            voters,
            turnout,
            partyWorkers: 2 + ((seed * 7) % 15),
            lastVisit: `${1 + ((seed * 3) % 10)} days ago`,
            winMargin2019: ((seed * 17) % 200 - 100) / 10,
            contactPerson: ['Rajesh Kumar', 'Priya Singh', 'Amit Sharma', 'Sunita Devi', 'Vikram Patel'][seed % 5],
            contactPhone: `+91 ${9000000000 + (seed * 12345) % 999999999}`,
        });
    }
    return booths;
}

const statusColors = {
    Stronghold: { bg: 'bg-orange-100', text: 'text-orange-700', dot: 'bg-orange-500' },
    Swing: { bg: 'bg-gray-100', text: 'text-gray-700', dot: 'bg-gray-500' },
    Opposition: { bg: 'bg-blue-100', text: 'text-blue-700', dot: 'bg-blue-500' },
};

export default function BoothPanel() {
    const {
        boothPanelOpen,
        selectedConstituencyForBooths,
        closeBoothPanel
    } = useCampaignStore();

    const [expandedBooth, setExpandedBooth] = useState<string | null>(null);

    // Generate all booths using useMemo for consistency
    const { booths, boothCount } = useMemo(() => {
        if (!selectedConstituencyForBooths) return { booths: [], boothCount: 0 };
        // Seed the count based on constituency name for consistency
        const count = 50 + (selectedConstituencyForBooths.name.length * 7) % 200;
        return {
            booths: generateMockBooths(selectedConstituencyForBooths.name, count),
            boothCount: count
        };
    }, [selectedConstituencyForBooths]);

    if (!boothPanelOpen || !selectedConstituencyForBooths) return null;

    const toggleExpand = (boothId: string) => {
        setExpandedBooth(expandedBooth === boothId ? null : boothId);
    };

    return (
        <div className="absolute top-4 left-16 w-96 bg-white rounded-lg shadow-xl border border-slate-200 z-[900] max-h-[calc(100vh-150px)] flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-slate-100 flex justify-between items-center shrink-0">
                <div>
                    <h3 className="font-bold text-slate-800 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-indigo-600" />
                        Polling Stations
                    </h3>
                    <p className="text-xs text-slate-500">{selectedConstituencyForBooths.name}</p>
                </div>
                <button
                    onClick={closeBoothPanel}
                    className="text-slate-400 hover:text-slate-600 transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Stats Summary */}
            <div className="p-3 bg-slate-50 border-b border-slate-100 shrink-0">
                <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                        <p className="text-lg font-bold text-orange-600">
                            {booths.filter(b => b.status === 'Stronghold').length}
                        </p>
                        <p className="text-xs text-slate-500">Stronghold</p>
                    </div>
                    <div>
                        <p className="text-lg font-bold text-gray-600">
                            {booths.filter(b => b.status === 'Swing').length}
                        </p>
                        <p className="text-xs text-slate-500">Swing</p>
                    </div>
                    <div>
                        <p className="text-lg font-bold text-blue-600">
                            {booths.filter(b => b.status === 'Opposition').length}
                        </p>
                        <p className="text-xs text-slate-500">Opposition</p>
                    </div>
                </div>
            </div>

            {/* Booth List - Show ALL booths */}
            <div className="flex-1 overflow-y-auto p-2 space-y-2">
                {booths.map((booth) => {
                    const colors = statusColors[booth.status];
                    const isExpanded = expandedBooth === booth.id;

                    return (
                        <div
                            key={booth.id}
                            className={`rounded-lg border cursor-pointer transition-all hover:shadow-md ${colors.bg} border-slate-200`}
                        >
                            {/* Main Row - Clickable */}
                            <div
                                onClick={() => toggleExpand(booth.id)}
                                className="p-3 flex justify-between items-start"
                            >
                                <div className="flex items-center gap-2 flex-1">
                                    <span className={`w-2 h-2 rounded-full shrink-0 ${colors.dot}`}></span>
                                    <div className="min-w-0">
                                        <h4 className="text-sm font-semibold text-slate-800">{booth.name}</h4>
                                        <div className="flex gap-3 text-xs text-slate-600 mt-1">
                                            <span>Voters: {booth.voters.toLocaleString()}</span>
                                            <span>Turnout: {booth.turnout}%</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${colors.bg} ${colors.text}`}>
                                        {booth.status}
                                    </span>
                                    {isExpanded ? (
                                        <ChevronUp className="w-4 h-4 text-slate-400" />
                                    ) : (
                                        <ChevronDown className="w-4 h-4 text-slate-400" />
                                    )}
                                </div>
                            </div>

                            {/* Expanded Details */}
                            {isExpanded && (
                                <div className="px-3 pb-3 pt-1 border-t border-slate-200/50">
                                    <div className="grid grid-cols-2 gap-3 text-xs">
                                        <div className="flex items-center gap-2 text-slate-600">
                                            <Users className="w-3 h-3" />
                                            <span>Workers: <strong>{booth.partyWorkers}</strong></span>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-600">
                                            <Clock className="w-3 h-3" />
                                            <span>Last Visit: <strong>{booth.lastVisit}</strong></span>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-600">
                                            <TrendingUp className="w-3 h-3" />
                                            <span>2019 Margin: <strong className={booth.winMargin2019 > 0 ? 'text-green-600' : 'text-red-600'}>{booth.winMargin2019.toFixed(1)}%</strong></span>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-600">
                                            <Vote className="w-3 h-3" />
                                            <span>Contact: <strong>{booth.contactPerson.split(' ')[0]}</strong></span>
                                        </div>
                                    </div>
                                    <div className="mt-2 pt-2 border-t border-slate-200/50 text-xs text-slate-500">
                                        📞 {booth.contactPhone}
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-slate-100 bg-slate-50 shrink-0">
                <p className="text-xs text-slate-500 text-center">
                    Showing all {boothCount} booths • Click to expand
                </p>
            </div>
        </div>
    );
}
