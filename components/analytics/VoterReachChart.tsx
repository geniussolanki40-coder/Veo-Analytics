'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Jan', reach: 1200 },
    { name: 'Feb', reach: 2800 },
    { name: 'Mar', reach: 5500 },
    { name: 'Apr', reach: 7200 },
    { name: 'May', reach: 10500 },
    { name: 'Jun', reach: 14800 },
    { name: 'Jul', reach: 15200 },
    { name: 'Aug', reach: 18500 },
];

export default function VoterReachChart() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 h-full outline-none focus:outline-none" tabIndex={-1}>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Voter Reach</h3>
            <div className="h-[250px] outline-none" style={{ outline: 'none' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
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
                            tickFormatter={(value) => value >= 1000 ? `${value / 1000}k` : value}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#fff',
                                border: '1px solid #e5e7eb',
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                            }}
                            formatter={(value) => value !== undefined ? [Number(value).toLocaleString(), 'Voters'] : ['N/A', 'Voters']}
                        />
                        <Bar
                            dataKey="reach"
                            fill="#7c3aed"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={50}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <p className="text-xs text-gray-500 text-center mt-2">Voter Reach</p>
        </div>
    );
}
