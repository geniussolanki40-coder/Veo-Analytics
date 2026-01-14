'use client';

export default function MapLegend() {
    const legendItems = [
        { color: '#F5A623', label: 'NDA (Stronghold)' },
        { color: '#95A5A6', label: 'Other (Swing)' },
        { color: '#5DADE2', label: 'INDIA (Opposition)' },
    ];

    return (
        <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 p-3 z-[500]">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Alliance
            </h3>
            <div className="space-y-1.5">
                {legendItems.map((item) => (
                    <div key={item.label} className="flex items-center gap-2">
                        <span
                            className="w-3 h-3 rounded-sm border border-gray-300"
                            style={{ backgroundColor: item.color }}
                        />
                        <span className="text-xs text-gray-700">{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

