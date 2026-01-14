'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
    Home,
    Map,
    BarChart3,
    Settings,
    ChevronLeft,
} from 'lucide-react';

interface NavItem {
    id: string;
    name: string;
    icon: React.ReactNode;
}

const navItems: NavItem[] = [
    { id: 'home', name: 'Home', icon: <Home className="w-5 h-5" /> },
    { id: 'map', name: 'Map View', icon: <Map className="w-5 h-5" /> },
    { id: 'campaign', name: 'Campaign', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'options', name: 'Options', icon: <Settings className="w-5 h-5" /> },
];

interface SidebarProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <aside
            className={`
        fixed left-0 top-0 h-screen bg-white border-r border-gray-200
        flex flex-col z-50 transition-all duration-300 shadow-sm
        ${collapsed ? 'w-16' : 'w-56'}
      `}
        >
            {/* Logo */}
            <div className="h-16 flex items-center px-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                    {!collapsed ? (
                        <Image
                            src="/veo-logo.png"
                            alt="Veo Analytics"
                            width={180}
                            height={40}
                            className="object-contain"
                            priority
                        />
                    ) : (
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">V</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-4 overflow-y-auto">
                <ul className="space-y-1 px-2">
                    {navItems.map((item) => (
                        <li key={item.id}>
                            <button
                                onClick={() => onTabChange(item.id)}
                                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all
                  ${activeTab === item.id
                                        ? 'bg-blue-50 text-blue-700 font-medium'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }
                `}
                            >
                                {item.icon}
                                {!collapsed && <span className="text-sm">{item.name}</span>}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Bottom Section */}
            <div className="border-t border-gray-100">
                <button
                    onClick={() => onTabChange('settings')}
                    className={`
            w-full flex items-center gap-3 px-4 py-3 transition-all
            ${activeTab === 'settings'
                            ? 'text-blue-700 bg-blue-50'
                            : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                        }
          `}
                >
                    <Settings className="w-5 h-5" />
                    {!collapsed && <span className="text-sm">Settings</span>}
                </button>

                {/* Collapse Toggle */}
                <div className="flex items-center justify-end px-4 py-3 border-t border-gray-100">
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="p-1.5 rounded-md text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all"
                    >
                        <ChevronLeft className={`w-4 h-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
                    </button>
                </div>
            </div>
        </aside>
    );
}
