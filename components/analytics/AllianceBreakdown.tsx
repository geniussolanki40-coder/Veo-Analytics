'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const data = [
    { name: 'NDA', value: 293, color: '#F5A623' },
    { name: 'INDIA', value: 234, color: '#5DADE2' },
    { name: 'Others', value: 16, color: '#95A5A6' },
];

const stateData = [
    { state: 'Uttar Pradesh', nda: 62, india: 18, total: 80 },
    { state: 'Maharashtra', nda: 28, india: 17, total: 48 },
    { state: 'West Bengal', nda: 18, india: 24, total: 42 },
    { state: 'Bihar', nda: 30, india: 10, total: 40 },
    { state: 'Tamil Nadu', nda: 0, india: 37, total: 39 },
    { state: 'Madhya Pradesh', nda: 29, india: 0, total: 29 },
];

export default function AllianceBreakdown() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 outline-none focus:outline-none" tabIndex={-1}>
            <h3 className="text-lg font-bold text-gray-900 mb-4">2024 Seat Breakdown</h3>

            <div className="grid grid-cols-2 gap-4">
                {/* Pie Chart */}
                <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={50}
                                outerRadius={80}
                                paddingAngle={2}
                                dataKey="value"
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip
                                formatter={(value) => [`${value} seats`, '']}
                                contentStyle={{
                                    backgroundColor: '#fff',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                }}
                            />
                            <Legend
                                verticalAlign="bottom"
                                height={36}
                                formatter={(value, entry) => (
                                    <span className="text-sm text-gray-700">{value}</span>
                                )}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* State Breakdown */}
                <div className="space-y-2 max-h-[200px] overflow-y-auto">
                    <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Top States</p>
                    {stateData.map((state, index) => (
                        <div key={index} className="text-sm">
                            <div className="flex justify-between mb-1">
                                <span className="text-gray-700">{state.state}</span>
                                <span className="font-medium">{state.total}</span>
                            </div>
                            <div className="flex h-2 rounded-full overflow-hidden bg-gray-100">
                                <div
                                    className="bg-orange-400"
                                    style={{ width: `${(state.nda / state.total) * 100}%` }}
                                />
                                <div
                                    className="bg-blue-400"
                                    style={{ width: `${(state.india / state.total) * 100}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
