import { create } from 'zustand';

export interface Booth {
    id: string;
    name: string;
    status: 'stronghold' | 'swing' | 'opposition';
    partyWorkers: number;
    targetedTurnout: number;
    localContact: string;
    contactPhone: string;
    lat: number;
    lng: number;
}

interface CompareTarget {
    id: number;
    name: string;
}

interface CampaignState {
    // Selection state
    selectedConstituency: string | null;
    assemblyType: 'lok_sabha' | 'vidhan_sabha';
    selectedBooth: Booth | null;

    // Map state
    hoveredConstituency: string | null;

    // Options (user preferences for flip logic)
    userParty: string | null;
    targetConstituency: string | null;
    suggestionCount: number;        // 0-5, each adds 2% swing
    opponentSentiment: number;      // 0-100%

    // Compare mode
    compareMode: boolean;
    compareFirst: CompareTarget | null;

    // Booth panel
    boothPanelOpen: boolean;
    selectedConstituencyForBooths: { id: number; name: string } | null;

    // Actions
    setConstituency: (id: string) => void;
    setAssemblyType: (type: 'lok_sabha' | 'vidhan_sabha') => void;
    setSelectedBooth: (booth: Booth | null) => void;
    setHoveredConstituency: (id: string | null) => void;

    // Options actions
    setUserParty: (party: string | null) => void;
    setTargetConstituency: (constituency: string | null) => void;
    setSuggestionCount: (count: number) => void;
    setOpponentSentiment: (sentiment: number) => void;

    // Compare actions
    startCompare: (target: CompareTarget) => void;
    cancelCompare: () => void;
    completeCompare: (second: CompareTarget) => [CompareTarget, CompareTarget] | null;

    // Booth panel actions
    openBoothPanel: (constituency: { id: number; name: string }) => void;
    closeBoothPanel: () => void;
}

export const useCampaignStore = create<CampaignState>((set, get) => ({
    // Initial state
    selectedConstituency: null,  // Start with null for full India view
    assemblyType: 'lok_sabha',
    selectedBooth: null,
    hoveredConstituency: null,

    // Options initial state
    userParty: null,
    targetConstituency: null,
    suggestionCount: 0,
    opponentSentiment: 0,

    // Compare initial state
    compareMode: false,
    compareFirst: null,

    // Booth panel initial state
    boothPanelOpen: false,
    selectedConstituencyForBooths: null,

    // Actions
    setConstituency: (id) => set({ selectedConstituency: id }),
    setAssemblyType: (type) => set({ assemblyType: type }),
    setSelectedBooth: (booth) => set({ selectedBooth: booth }),
    setHoveredConstituency: (id) => set({ hoveredConstituency: id }),

    // Options actions
    setUserParty: (party) => set({ userParty: party }),
    setTargetConstituency: (constituency) => set({ targetConstituency: constituency }),
    setSuggestionCount: (count) => set({ suggestionCount: Math.max(0, Math.min(5, count)) }),
    setOpponentSentiment: (sentiment) => set({ opponentSentiment: Math.max(0, Math.min(100, sentiment)) }),

    // Compare actions
    startCompare: (target) => set({ compareMode: true, compareFirst: target }),
    cancelCompare: () => set({ compareMode: false, compareFirst: null }),
    completeCompare: (second) => {
        const first = get().compareFirst;
        if (!first || first.id === second.id) return null;
        set({ compareMode: false, compareFirst: null });
        return [first, second];
    },

    // Booth panel actions
    openBoothPanel: (constituency) => set({
        boothPanelOpen: true,
        selectedConstituencyForBooths: constituency
    }),
    closeBoothPanel: () => set({
        boothPanelOpen: false,
        selectedConstituencyForBooths: null
    }),
}));

