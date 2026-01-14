'use client';

import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Feb', sentiment: 0.62, bar: 0.62 },
    { name: 'Mar', sentiment: 0.68, bar: 0.68 },
    { name: 'Apr', sentiment: 0.55, bar: 0.55 },
    { name: 'May', sentiment: 0.52, bar: 0.52 },
    { name: 'Jun', sentiment: 0.42, bar: 0.42 },
    { name: 'Jul', sentiment: 0.88, bar: 0.88 },
    { name: 'Aug', sentiment: 0.92, bar: 0.92 },
];

export default function SentimentChart() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 h-full outline-none focus:outline-none" tabIndex={-1}>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Sentiment Index</h3>
            <div className="h-[250px] outline-none" style={{ outline: 'none' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 12, fill: '#6b7280' }}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 12, fill: '#6b7280' }}
                            domain={[0, 1]}
                            tickFormatter={(value) => value.toFixed(2)}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#fff',
                                border: '1px solid #e5e7eb',
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                            }}
                            formatter={(value) => value !== undefined ? [Number(value).toFixed(2), 'Sentiment'] : ['N/A', 'Sentiment']}
                        />
                        <Bar
                            dataKey="bar"
                            fill="#7c3aed"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={40}
                            fillOpacity={0.8}
                        />
                        <Line
                            type="monotone"
                            dataKey="sentiment"
                            stroke="#1f2937"
                            strokeWidth={2}
                            dot={{ fill: '#1f2937', strokeWidth: 0, r: 4 }}
                        />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
            <p className="text-xs text-gray-500 text-center mt-2">Sentiment Index</p>
        </div>
    );
}
