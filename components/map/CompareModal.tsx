'use client';

import { useState, useEffect } from 'react';
import { X, GitCompare, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { getConstituencyData, getPartyBadgeClass, ConstituencyResult } from '@/lib/electionData';

interface CompareModalProps {
    constituency1: { id: number; name: string };
    constituency2: { id: number; name: string };
    onClose: () => void;
}

export default function CompareModal({ constituency1, constituency2, onClose }: CompareModalProps) {
    const [data1, setData1] = useState<ConstituencyResult | null>(null);
    const [data2, setData2] = useState<ConstituencyResult | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            setLoading(true);
            const [result1, result2] = await Promise.all([
                getConstituencyData(constituency1.name, 2024),
                getConstituencyData(constituency2.name, 2024),
            ]);
            setData1(result1);
            setData2(result2);
            setLoading(false);
        }
        loadData();
    }, [constituency1.name, constituency2.name]);

    if (loading) {
        return (
            <div className="fixed inset-0 bg-black/50 z-[2000] flex items-center justify-center p-4">
                <div className="bg-white rounded-xl p-8">
                    <div className="animate-spin w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full mx-auto"></div>
                    <p className="mt-4 text-slate-600">Loading comparison data...</p>
                </div>
            </div>
        );
    }

    const compareValue = (val1: number, val2: number) => {
        if (val1 > val2) return <TrendingUp className="w-4 h-4 text-green-500" />;
        if (val1 < val2) return <TrendingDown className="w-4 h-4 text-red-500" />;
        return <Minus className="w-4 h-4 text-gray-400" />;
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-[2000] flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[85vh] overflow-hidden">
                {/* Header */}
                <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-gradient-to-r from-indigo-600 to-purple-600">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <GitCompare className="w-5 h-5" />
                        Constituency Comparison
                    </h2>
                    <button onClick={onClose} className="text-white/80 hover:text-white">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto max-h-[70vh]">
                    <div className="grid grid-cols-2 gap-6">
                        {/* Constituency 1 */}
                        <div className="space-y-4">
                            <div className="text-center p-4 bg-indigo-50 rounded-lg">
                                <h3 className="text-xl font-bold text-indigo-900">{constituency1.name}</h3>
                                <p className="text-sm text-indigo-600">ID: {constituency1.id}</p>
                            </div>

                            {data1 && (
                                <>
                                    <div className="p-4 bg-slate-50 rounded-lg">
                                        <p className="text-xs text-slate-500 uppercase font-semibold mb-2">Winner</p>
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={`/logos/${data1.winner.party}.png`}
                                                alt={data1.winner.party}
                                                className="w-10 h-10 object-contain"
                                                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                            />
                                            <div>
                                                <p className="font-bold text-slate-900">{data1.winner.name}</p>
                                                <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${getPartyBadgeClass(data1.winner.party)}`}>
                                                    {data1.winner.party}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="p-3 bg-white border border-slate-200 rounded-lg text-center">
                                            <p className="text-2xl font-bold text-slate-900">{data1.marginPercent.toFixed(1)}%</p>
                                            <p className="text-xs text-slate-500">Victory Margin</p>
                                        </div>
                                        <div className="p-3 bg-white border border-slate-200 rounded-lg text-center">
                                            <p className="text-2xl font-bold text-slate-900">{(data1.totalVotes / 1000).toFixed(0)}K</p>
                                            <p className="text-xs text-slate-500">Total Votes</p>
                                        </div>
                                    </div>

                                    <div className="p-3 bg-white border border-slate-200 rounded-lg">
                                        <p className="text-xs text-slate-500 uppercase font-semibold mb-2">Top Candidates</p>
                                        <div className="space-y-2">
                                            {data1.allCandidates.slice(0, 3).map((c, i) => (
                                                <div key={i} className="flex justify-between items-center text-sm">
                                                    <span className="flex items-center gap-2">
                                                        <span className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-green-500' : 'bg-slate-300'}`}></span>
                                                        <span className={`px-1.5 py-0.5 rounded text-xs ${getPartyBadgeClass(c.party)}`}>{c.party}</span>
                                                    </span>
                                                    <span className="font-mono">{c.votes.toLocaleString()}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Constituency 2 */}
                        <div className="space-y-4">
                            <div className="text-center p-4 bg-purple-50 rounded-lg">
                                <h3 className="text-xl font-bold text-purple-900">{constituency2.name}</h3>
                                <p className="text-sm text-purple-600">ID: {constituency2.id}</p>
                            </div>

                            {data2 && (
                                <>
                                    <div className="p-4 bg-slate-50 rounded-lg">
                                        <p className="text-xs text-slate-500 uppercase font-semibold mb-2">Winner</p>
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={`/logos/${data2.winner.party}.png`}
                                                alt={data2.winner.party}
                                                className="w-10 h-10 object-contain"
                                                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                            />
                                            <div>
                                                <p className="font-bold text-slate-900">{data2.winner.name}</p>
                                                <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${getPartyBadgeClass(data2.winner.party)}`}>
                                                    {data2.winner.party}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="p-3 bg-white border border-slate-200 rounded-lg text-center">
                                            <p className="text-2xl font-bold text-slate-900">{data2.marginPercent.toFixed(1)}%</p>
                                            <p className="text-xs text-slate-500">Victory Margin</p>
                                        </div>
                                        <div className="p-3 bg-white border border-slate-200 rounded-lg text-center">
                                            <p className="text-2xl font-bold text-slate-900">{(data2.totalVotes / 1000).toFixed(0)}K</p>
                                            <p className="text-xs text-slate-500">Total Votes</p>
                                        </div>
                                    </div>

                                    <div className="p-3 bg-white border border-slate-200 rounded-lg">
                                        <p className="text-xs text-slate-500 uppercase font-semibold mb-2">Top Candidates</p>
                                        <div className="space-y-2">
                                            {data2.allCandidates.slice(0, 3).map((c, i) => (
                                                <div key={i} className="flex justify-between items-center text-sm">
                                                    <span className="flex items-center gap-2">
                                                        <span className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-green-500' : 'bg-slate-300'}`}></span>
                                                        <span className={`px-1.5 py-0.5 rounded text-xs ${getPartyBadgeClass(c.party)}`}>{c.party}</span>
                                                    </span>
                                                    <span className="font-mono">{c.votes.toLocaleString()}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Comparison Summary */}
                    {data1 && data2 && (
                        <div className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-100">
                            <h4 className="font-semibold text-slate-800 mb-3">Quick Comparison</h4>
                            <div className="grid grid-cols-3 gap-4 text-sm">
                                <div className="flex items-center justify-between">
                                    <span className="text-slate-600">Margin:</span>
                                    <span className="flex items-center gap-1">
                                        {compareValue(data1.marginPercent, data2.marginPercent)}
                                        <span className="font-mono">{Math.abs(data1.marginPercent - data2.marginPercent).toFixed(1)}%</span>
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-slate-600">Votes:</span>
                                    <span className="flex items-center gap-1">
                                        {compareValue(data1.totalVotes, data2.totalVotes)}
                                        <span className="font-mono">{Math.abs(data1.totalVotes - data2.totalVotes).toLocaleString()}</span>
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-slate-600">Same Party:</span>
                                    <span className={`font-bold ${data1.winner.party === data2.winner.party ? 'text-green-600' : 'text-red-600'}`}>
                                        {data1.winner.party === data2.winner.party ? 'Yes' : 'No'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
