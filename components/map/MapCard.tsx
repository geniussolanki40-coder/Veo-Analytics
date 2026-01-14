'use client';

import { useState, useEffect } from 'react';
import { X, Star, MapPin, GitCompare } from 'lucide-react';
import { useCampaignStore } from '@/store/campaignStore';
import {
    getConstituencyData,
    getAlliance,
    getPartyBadgeClass,
    ConstituencyResult
} from '@/lib/electionData';

interface MapCardProps {
    data: {
        id: number;
        name: string;
    };
    onClose: () => void;
}

// Party Logo component with PNG/SVG fallback and high-quality rendering
function PartyLogo({ party, size = 'md' }: { party: string; size?: 'sm' | 'md' }) {
    const [imgSrc, setImgSrc] = useState(`/logos/${party}.png`);
    const [failed, setFailed] = useState(false);

    // Reset when party changes
    useEffect(() => {
        setImgSrc(`/logos/${party}.png`);
        setFailed(false);
    }, [party]);

    const sizeClass = size === 'sm' ? 'w-8 h-8' : 'w-12 h-12';
    const textSize = size === 'sm' ? 'text-sm' : 'text-lg';

    if (failed || !party || party === 'NONE' || party === 'IND') {
        return (
            <div className={`${sizeClass} flex items-center justify-center bg-slate-100 rounded`}>
                <span className={`font-bold text-slate-600 ${textSize}`}>{party?.charAt(0) || '?'}</span>
            </div>
        );
    }

    return (
        <img
            src={imgSrc}
            alt={party}
            className={`${sizeClass} object-contain`}
            style={{
                imageRendering: 'auto',
                WebkitFontSmoothing: 'antialiased',
            }}
            onError={() => {
                if (imgSrc.endsWith('.png')) {
                    setImgSrc(`/logos/${party}.svg`);
                } else {
                    setFailed(true);
                }
            }}
        />
    );
}

// Clean party name for display
function cleanPartyName(party: string): string {
    if (!party || party === 'NONE' || party === '') return 'IND';
    if (party === 'INDEP' || party.includes('INDEPENDENT')) return 'IND';
    return party;
}

export default function MapCard({ data, onClose }: MapCardProps) {
    const [electionData, setElectionData] = useState<ConstituencyResult | null>(null);
    const [loading, setLoading] = useState(true);

    const {
        userParty,
        suggestionCount,
        opponentSentiment,
        startCompare,
        openBoothPanel,
        compareMode,
    } = useCampaignStore();

    // Load real election data
    useEffect(() => {
        async function loadData() {
            setLoading(true);
            const result = await getConstituencyData(data.name, 2024);
            setElectionData(result);
            setLoading(false);
        }
        loadData();
    }, [data.name]);

    // Calculate flip logic
    const swingPercent = suggestionCount * 2;
    const totalSwing = swingPercent + opponentSentiment;

    let flipped = false;
    let flippable = false;
    let newWinnerParty = electionData?.winner?.party || '';
    let newWinnerName = electionData?.winner?.name || '';

    if (electionData && userParty) {
        const incumbentParty = electionData.winner.party;
        const margin = electionData.marginPercent;

        // Check if flip is possible
        if (userParty !== incumbentParty && totalSwing > margin) {
            flipped = true;
            // Find candidate from user's party or use runner-up
            const userCandidate = electionData.allCandidates.find(c => c.party === userParty);
            if (userCandidate) {
                newWinnerParty = userCandidate.party;
                newWinnerName = userCandidate.name;
            } else if (electionData.runnerUp) {
                newWinnerParty = electionData.runnerUp.party;
                newWinnerName = electionData.runnerUp.name;
            }
        } else if (userParty !== incumbentParty && margin < 15) {
            // Seat is flippable but not flipped yet
            flippable = true;
        }
    }

    if (loading) {
        return (
            <div className="absolute top-4 right-4 w-80 bg-white rounded-lg shadow-xl border border-slate-200 z-[1000] p-6">
                <div className="animate-pulse space-y-3">
                    <div className="h-6 bg-slate-200 rounded w-2/3"></div>
                    <div className="h-4 bg-slate-200 rounded w-1/3"></div>
                    <div className="h-20 bg-slate-100 rounded"></div>
                </div>
            </div>
        );
    }

    const winnerParty = electionData?.winner?.party || 'Unknown';
    const winnerName = electionData?.winner?.name || 'Unknown';
    const margin = electionData?.margin || 0;
    const marginPercent = electionData?.marginPercent || 0;

    // Count booths (mock for now)
    const boothCount = Math.floor(Math.random() * 200) + 50;

    return (
        <div className="absolute top-4 right-4 w-80 bg-white rounded-lg shadow-xl border border-slate-200 z-[1000]">
            {/* Header */}
            <div className="flex justify-between items-start p-4 border-b border-slate-100">
                <div>
                    <h3 className="font-bold text-lg text-slate-800">{data.name}</h3>
                    <p className="text-xs text-slate-500">ID: {data.id}</p>
                </div>
                <div className="flex space-x-1">
                    <button className="text-slate-400 hover:text-yellow-500 transition-colors" title="Bookmark">
                        <Star className="w-5 h-5" />
                    </button>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Winner Section */}
            <div className="p-4">
                <div className="mb-3 p-3 bg-slate-50 rounded">
                    <p className="text-xs text-slate-500 uppercase font-semibold mb-2">
                        CURRENT WINNER (2024)
                    </p>
                    <div className="flex items-center">
                        {/* Party Logo */}
                        <div className="w-12 h-12 bg-white rounded border border-slate-200 flex items-center justify-center mr-3 shrink-0 overflow-hidden">
                            <PartyLogo party={winnerParty} size="md" />
                        </div>
                        <div className="min-w-0">
                            <span className="font-bold text-slate-900 block truncate">{winnerName}</span>
                            <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold mt-1 ${getPartyBadgeClass(winnerParty)}`}>
                                {winnerParty}
                            </span>
                        </div>
                    </div>
                    <div className="mt-3 flex justify-between text-sm">
                        <span className="text-slate-600">Victory Margin:</span>
                        <span className="font-mono font-bold text-slate-900">
                            {marginPercent.toFixed(1)}% ({margin.toLocaleString()})
                        </span>
                    </div>
                </div>

                {/* Simulated Result Section */}
                {userParty && (
                    <div className={`mb-3 p-3 rounded border ${flipped
                        ? 'bg-green-50 border-green-200'
                        : flippable
                            ? 'bg-amber-50 border-amber-200'
                            : 'bg-red-50 border-red-200'
                        }`}>
                        <p className={`text-xs uppercase font-semibold mb-2 ${flipped ? 'text-green-600' : flippable ? 'text-amber-600' : 'text-red-600'
                            }`}>
                            SIMULATED RESULT (AFTER SUGGESTIONS)
                        </p>
                        <div className="flex items-center">
                            <div className={`w-10 h-10 rounded border flex items-center justify-center mr-2 shrink-0 ${flipped ? 'bg-white border-green-200' : 'bg-white border-red-200'
                                }`}>
                                <PartyLogo party={flipped ? newWinnerParty : winnerParty} size="sm" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <span className={`font-bold block truncate text-sm ${flipped ? 'text-green-800' : 'text-red-800'
                                    }`}>
                                    {flipped ? newWinnerName : winnerName}
                                </span>
                                <span className={`text-xs ${flipped ? 'text-green-600' : 'text-red-600'}`}>
                                    {flipped ? newWinnerParty : winnerParty}
                                </span>
                            </div>
                            <span className={`px-2 py-0.5 text-white text-xs font-bold rounded ${flipped ? 'bg-green-500' : flippable ? 'bg-amber-500' : 'bg-red-500'
                                }`}>
                                {flipped ? 'Flipped' : flippable ? 'Possible' : 'Not Flipped'}
                            </span>
                        </div>
                        {!flipped && (
                            <p className="mt-2 text-xs text-slate-500">
                                Need {(marginPercent - totalSwing).toFixed(1)}% more swing to flip
                            </p>
                        )}
                    </div>
                )}

                {/* Parties in Constituency */}
                {electionData && (
                    <div className="mb-3 pt-2 border-t border-slate-100">
                        <p className="text-xs text-slate-500 uppercase font-semibold mb-2">All Parties</p>
                        <div className="flex flex-wrap gap-1">
                            {electionData.allCandidates
                                .filter(c => c.party && c.party !== 'NONE' && c.party !== '')
                                .slice(0, 6)
                                .map((c, i) => (
                                    <span
                                        key={i}
                                        className={`px-2 py-0.5 rounded text-xs font-medium ${getPartyBadgeClass(c.party)}`}
                                    >
                                        {cleanPartyName(c.party)}
                                    </span>
                                ))}
                            {electionData.allCandidates.filter(c => c.party && c.party !== 'NONE').length > 6 && (
                                <span className="px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600">
                                    +{electionData.allCandidates.filter(c => c.party && c.party !== 'NONE').length - 6} more
                                </span>
                            )}
                        </div>
                    </div>
                )}

                {/* Action Buttons */}
                <div className="flex space-x-2 mt-4">
                    <button
                        onClick={() => openBoothPanel({ id: data.id, name: data.name })}
                        className="flex-1 bg-indigo-600 text-white py-2 rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center justify-center"
                    >
                        <MapPin className="w-4 h-4 mr-1" />
                        {boothCount} Booths
                    </button>
                    <button
                        onClick={() => startCompare({ id: data.id, name: data.name })}
                        className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors flex items-center justify-center ${compareMode
                            ? 'bg-purple-600 text-white hover:bg-purple-700'
                            : 'bg-slate-600 text-white hover:bg-slate-700'
                            }`}
                    >
                        <GitCompare className="w-4 h-4 mr-1" />
                        {compareMode ? 'Select 2nd' : 'Compare'}
                    </button>
                </div>
            </div>
        </div>
    );
}
