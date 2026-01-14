'use client';

import { useState } from 'react';
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import VeoMap from "@/components/map/VeoMap";
import VoterReachChart from "@/components/analytics/VoterReachChart";
import SentimentChart from "@/components/analytics/SentimentChart";
import BoothStatusTable from "@/components/analytics/BoothStatusTable";
import CampaignStats from "@/components/analytics/CampaignStats";
import AllianceBreakdown from "@/components/analytics/AllianceBreakdown";
import TrendAnalysis from "@/components/analytics/TrendAnalysis";
import OptionsPanel from "@/components/settings/OptionsPanel";
import HomePage from "@/components/home/HomePage";

export default function Home() {
  const [activeTab, setActiveTab] = useState('map');

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 ml-56">
        <Header />

        <div className="p-6">
          {/* Map View Tab */}
          {activeTab === 'map' && (
            <div className="h-[calc(100vh-120px)] bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <VeoMap />
            </div>
          )}

          {/* Campaign Tab - Analytics & Charts */}
          {activeTab === 'campaign' && (
            <div className="space-y-6">
              {/* Stats Row */}
              <CampaignStats />

              {/* Charts Row 1 */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <AllianceBreakdown />
                <TrendAnalysis />
              </div>

              {/* Charts Row 2 */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <VoterReachChart />
                <SentimentChart />
                <BoothStatusTable />
              </div>
            </div>
          )}

          {/* Options Tab */}
          {activeTab === 'options' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 max-w-2xl">
              <OptionsPanel />
            </div>
          )}

          {/* Home Tab */}
          {activeTab === 'home' && (
            <HomePage onNavigate={setActiveTab} />
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Settings</h2>
              <p className="text-gray-600">Settings panel coming soon...</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

