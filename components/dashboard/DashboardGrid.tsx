'use client';

import VeoMap from '../map/VeoMap';
import VoterReachChart from '../analytics/VoterReachChart';
import SentimentChart from '../analytics/SentimentChart';
import BoothStatusTable from '../analytics/BoothStatusTable';

export default function DashboardGrid() {
    return (
        <div className="flex flex-col gap-6 h-full">
            {/* Map Section - Takes most of the space */}
            <div className="flex-1 min-h-[450px]">
                <VeoMap />
            </div>

            {/* Analytics Row - Fixed height */}
            <div className="grid grid-cols-3 gap-6">
                <VoterReachChart />
                <SentimentChart />
                <BoothStatusTable />
            </div>
        </div>
    );
}
