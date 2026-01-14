'use client';

interface BoothData {
    id: string;
    name: string;
    status: 'good' | 'warning' | 'critical';
    statusText: string;
    count: number;
}

const boothData: BoothData[] = [
    { id: '1234', name: 'Food', status: 'good', statusText: 'Active', count: 0 },
    { id: '1234', name: 'Female', status: 'good', statusText: 'Active', count: 0 },
    { id: '1234', name: 'Female', status: 'critical', statusText: 'Critical', count: 81 },
    { id: '1234', name: 'Female', status: 'critical', statusText: 'Warning', count: 61 },
    { id: '1234', name: 'Food', status: 'critical', statusText: 'Issue', count: 3 },
];

const statusColors = {
    good: 'bg-blue-500',
    warning: 'bg-yellow-500',
    critical: 'bg-gray-800',
};

export default function BoothStatusTable() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 h-full">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Booth Status</h3>

            {/* Table Header */}
            <div className="grid grid-cols-4 gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">
                <span>Booth #</span>
                <span>Status</span>
                <span>Status</span>
                <span className="text-right">Booth Status</span>
            </div>

            {/* Table Body */}
            <div className="space-y-2 max-h-[200px] overflow-y-auto">
                {boothData.map((booth, index) => (
                    <div
                        key={index}
                        className="grid grid-cols-4 gap-2 items-center py-2 px-2 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                        <span className="text-sm text-gray-900 font-medium">
                            Booth #{booth.id} {booth.name}
                        </span>
                        <span className="flex items-center gap-2">
                            <span className={`w-3 h-3 rounded-full ${statusColors[booth.status]}`} />
                        </span>
                        <span className="text-sm text-gray-600">{booth.statusText}</span>
                        <span className="text-right text-sm font-bold text-gray-900">
                            {booth.count.toString().padStart(2, '0')}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
