'use client';

import { useState, useEffect } from 'react';
import { useCampaignStore } from '@/store/campaignStore';
import { Settings, Users, TrendingUp, AlertCircle } from 'lucide-react';

// Major parties for selection
const MAJOR_PARTIES = [
    { abbr: 'BJP', name: 'Bharatiya Janata Party', color: '#FF9933' },
    { abbr: 'INC', name: 'Indian National Congress', color: '#00BFFF' },
    { abbr: 'AAP', name: 'Aam Aadmi Party', color: '#0066FF' },
    { abbr: 'TMC', name: 'All India Trinamool Congress', color: '#20C997' },
    { abbr: 'DMK', name: 'Dravida Munnetra Kazhagam', color: '#FF0000' },
    { abbr: 'SP', name: 'Samajwadi Party', color: '#FF0000' },
    { abbr: 'BSP', name: 'Bahujan Samaj Party', color: '#0000FF' },
    { abbr: 'YSRCP', name: 'YSR Congress Party', color: '#1E90FF' },
    { abbr: 'TDP', name: 'Telugu Desam Party', color: '#FFFF00' },
    { abbr: 'JDU', name: 'Janata Dal (United)', color: '#00FF00' },
    { abbr: 'SHS', name: 'Shiv Sena', color: '#FF6600' },
    { abbr: 'NCP', name: 'Nationalist Congress Party', color: '#00CED1' },
    { abbr: 'BJD', name: 'Biju Janata Dal', color: '#009933' },
    { abbr: 'RJD', name: 'Rashtriya Janata Dal', color: '#008000' },
    { abbr: 'JMM', name: 'Jharkhand Mukti Morcha', color: '#2E8B57' },
];

// Party logo with PNG -> SVG -> JPG fallback (resets on party change)
function PartyLogoPreview({ party }: { party: string }) {
    const [imgSrc, setImgSrc] = useState(`/logos/${party}.png`);
    const [, setFallbackIndex] = useState(0);

    // Reset when party changes
    useEffect(() => {
        setImgSrc(`/logos/${party}.png`);
        setFallbackIndex(0);
    }, [party]);

    const handleError = () => {
        setFallbackIndex(prev => {
            const nextIndex = prev + 1;
            const fallbacks = [`/logos/${party}.png`, `/logos/${party}.svg`, `/logos/${party}.jpg`];
            if (nextIndex < fallbacks.length) {
                setImgSrc(fallbacks[nextIndex]);
            }
            return nextIndex;
        });
    };

    return (
        <img
            src={imgSrc}
            alt={party}
            className="w-10 h-10 object-contain"
            onError={handleError}
        />
    );
}

export default function OptionsPanel() {
    const {
        userParty,
        suggestionCount,
        opponentSentiment,
        setUserParty,
        setSuggestionCount,
        setOpponentSentiment,
    } = useCampaignStore();

    const [isOtherParty, setIsOtherParty] = useState(false);
    const [customParty, setCustomParty] = useState('');

    // Check if current userParty is not in MAJOR_PARTIES (i.e., it's a custom "other" party)
    useEffect(() => {
        if (userParty && !MAJOR_PARTIES.find(p => p.abbr === userParty)) {
            setIsOtherParty(true);
            setCustomParty(userParty);
        }
    }, []);

    const handlePartyChange = (value: string) => {
        if (value === 'OTHER') {
            setIsOtherParty(true);
            setCustomParty('');
            setUserParty(null);
        } else {
            setIsOtherParty(false);
            setCustomParty('');
            setUserParty(value || null);
        }
    };

    const handleCustomPartyChange = (value: string) => {
        const cleaned = value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10);
        setCustomParty(cleaned);
        if (cleaned.length >= 2) {
            setUserParty(cleaned);
        } else {
            setUserParty(null);
        }
    };

    const swingPercent = suggestionCount * 2;
    const totalSwing = swingPercent + opponentSentiment;

    // Determine dropdown value
    const dropdownValue = isOtherParty ? 'OTHER' : (userParty || '');

    return (
        <div className="p-6 space-y-6">
            <div>
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-purple-600" />
                    Campaign Options
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                    Configure your campaign settings to see projected outcomes
                </p>
            </div>

            {/* Your Party Selection */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Users className="w-4 h-4 text-indigo-600" />
                    Your Party
                </label>
                <select
                    value={dropdownValue}
                    onChange={(e) => handlePartyChange(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-800 focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
                >
                    <option value="" className="text-gray-500">Select your party...</option>
                    {MAJOR_PARTIES.map((party) => (
                        <option key={party.abbr} value={party.abbr} className="text-gray-800">
                            {party.abbr} - {party.name}
                        </option>
                    ))}
                    <option value="OTHER" className="text-gray-800">
                        Other
                    </option>
                </select>

                {/* Custom Party Input */}
                {isOtherParty && (
                    <div className="mt-3">
                        <input
                            type="text"
                            value={customParty}
                            onChange={(e) => handleCustomPartyChange(e.target.value)}
                            placeholder="Enter party abbreviation (e.g., CPIM)"
                            className="w-full px-4 py-2.5 border border-purple-300 rounded-lg text-sm font-medium text-gray-800 focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-purple-50 placeholder-gray-400"
                            maxLength={10}
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Enter 2-10 letters/numbers for your party abbreviation
                        </p>
                    </div>
                )}

                {userParty && (
                    <div className="mt-3 flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                        <PartyLogoPreview party={userParty} />
                        <span className="text-sm font-medium text-gray-700">
                            Selected: <strong>{userParty}</strong>
                            {isOtherParty && <span className="text-purple-600 ml-1">(Custom)</span>}
                        </span>
                    </div>
                )}
            </div>

            {/* Suggestions Applied */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    Suggestions Applied
                </label>
                <p className="text-xs text-gray-500 mb-3">
                    Each suggestion adds 2% swing in your favor
                </p>
                <div className="flex items-center gap-4">
                    <input
                        type="range"
                        min="0"
                        max="5"
                        value={suggestionCount}
                        onChange={(e) => setSuggestionCount(parseInt(e.target.value))}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                    />
                    <div className="w-20 text-center">
                        <span className="text-2xl font-bold text-green-600">{suggestionCount}</span>
                        <span className="text-xs text-gray-500 block">of 5</span>
                    </div>
                </div>
                <div className="mt-3 px-3 py-2 bg-green-50 rounded-lg border border-green-200">
                    <span className="text-sm text-green-700">
                        Swing Effect: <strong>+{swingPercent}%</strong>
                    </span>
                </div>
            </div>

            {/* Opponent Sentiment */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600" />
                    Opponent Sentiment (Anti-Incumbency)
                </label>
                <p className="text-xs text-gray-500 mb-3">
                    Negative sentiment against the current winner
                </p>
                <div className="flex items-center gap-4">
                    <input
                        type="range"
                        min="0"
                        max="20"
                        value={opponentSentiment}
                        onChange={(e) => setOpponentSentiment(parseInt(e.target.value))}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                    />
                    <div className="w-20 text-center">
                        <span className="text-2xl font-bold text-red-600">{opponentSentiment}%</span>
                    </div>
                </div>
            </div>

            {/* Total Impact Summary */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-4 text-white">
                <h3 className="font-semibold mb-2">Total Projected Impact</h3>
                <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold">{totalSwing}%</span>
                    <span className="text-purple-200">swing potential</span>
                </div>
                <p className="text-xs text-purple-200 mt-2">
                    Constituencies where incumbent margin &lt; {totalSwing}% may flip in your favor
                </p>
            </div>

            {/* Instructions */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <h4 className="text-sm font-semibold text-amber-800 mb-1">How it works</h4>
                <ul className="text-xs text-amber-700 space-y-1">
                    <li>• Click on any constituency on the map to see current results</li>
                    <li>• The card will show if the seat can flip based on your settings</li>
                    <li>• Green = flipped in your favor, Red = not flipped</li>
                    <li>• Flip occurs when: swing + sentiment &gt; victory margin</li>
                </ul>
            </div>
        </div>
    );
}
