'use client';

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { month: 'Jan', nda: 245, india: 280, swing: 18 },
    { month: 'Feb', nda: 258, india: 268, swing: 17 },
    { month: 'Mar', nda: 272, india: 255, swing: 16 },
    { month: 'Apr', nda: 280, india: 248, swing: 15 },
    { month: 'May', nda: 288, india: 240, swing: 15 },
    { month: 'Jun', nda: 293, india: 234, swing: 16 },
];

export default function TrendAnalysis() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 outline-none focus:outline-none" tabIndex={-1}>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Projected Seat Trend</h3>
            <div className="h-[250px] outline-none" style={{ outline: 'none' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorNda" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#F5A623" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#F5A623" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorIndia" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#5DADE2" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#5DADE2" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                        <XAxis
                            dataKey="month"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 12, fill: '#6b7280' }}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 12, fill: '#6b7280' }}
                            domain={[200, 320]}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#fff',
                                border: '1px solid #e5e7eb',
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                            }}
                        />
                        <Area
                            type="monotone"
                            dataKey="nda"
                            stroke="#F5A623"
                            fillOpacity={1}
                            fill="url(#colorNda)"
                            strokeWidth={2}
                            name="NDA"
                        />
                        <Area
                            type="monotone"
                            dataKey="india"
                            stroke="#5DADE2"
                            fillOpacity={1}
                            fill="url(#colorIndia)"
                            strokeWidth={2}
                            name="INDIA"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-3">
                <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-orange-400"></span>
                    <span className="text-sm text-gray-600">NDA</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-blue-400"></span>
                    <span className="text-sm text-gray-600">INDIA</span>
                </div>
            </div>
        </div>
    );
}
