'use client';

// Types for election data
export interface Candidate {
    name: string;
    party: string;
    votes: number;
    sex?: string;
    age?: number;
}

export interface ConstituencyResult {
    state: string;
    constituency: string;
    constituencyId?: string;
    winner: Candidate;
    runnerUp: Candidate | null;
    allCandidates: Candidate[];
    totalVotes: number;
    margin: number;
    marginPercent: number;
}

export interface ElectionData {
    year: number;
    results: Map<string, ConstituencyResult>;
}

// Party to Alliance mapping
export const PARTY_ALLIANCES: Record<string, 'NDA' | 'INDIA' | 'OTHER'> = {
    // NDA
    'BJP': 'NDA', 'JDU': 'NDA', 'TDP': 'NDA', 'SHS': 'NDA', 'LJP': 'NDA',
    'AIADMK': 'NDA', 'SAD': 'NDA', 'NPP': 'NDA', 'NDPP': 'NDA', 'RLD': 'NDA',
    'APHLC': 'NDA', 'JDS': 'NDA', 'SKM': 'NDA', 'MNF': 'NDA', 'AGP': 'NDA',
    'AJSU': 'NDA', 'JSP': 'NDA', 'JANASENA': 'NDA',
    // INDIA
    'INC': 'INDIA', 'AAP': 'INDIA', 'TMC': 'INDIA', 'AITC': 'INDIA',
    'DMK': 'INDIA', 'SP': 'INDIA', 'NCP': 'INDIA', 'CPIM': 'INDIA',
    'CPI(M)': 'INDIA', 'CPI': 'INDIA', 'RJD': 'INDIA', 'JMM': 'INDIA',
    'IUML': 'INDIA', 'KC(M)': 'INDIA', 'VCK': 'INDIA', 'RSP': 'INDIA',
    'MDMK': 'INDIA', 'NC': 'INDIA', 'PDP': 'INDIA', 'SS-UBT': 'INDIA',
    'NCP-SP': 'INDIA',
};

// Party abbreviation normalization
const PARTY_ALIASES: Record<string, string> = {
    'Bharatiya Janata Party': 'BJP',
    'Indian National Congress': 'INC',
    'Aam Aadmi Party': 'AAP',
    'All India Trinamool Congress': 'TMC',
    'Dravida Munnetra Kazhagam': 'DMK',
    'Samajwadi Party': 'SP',
    'Communist Party of India (Marxist)': 'CPIM',
    'Communist Party of India  (Marxist)': 'CPIM',
    'Yuvajana Sramika Rythu Congress Party': 'YSRCP',
    'YSR Congress Party': 'YSRCP',
    'Telangana Rashtra Samithi': 'TRS',
    'Bharat Rashtra Samithi': 'BRS',
    'Biju Janata Dal': 'BJD',
    'Telugu Desam': 'TDP',
    'Shiv Sena': 'SHS',
    'Janata Dal (United)': 'JDU',
    'Bahujan Samaj Party': 'BSP',
    'Nationalist Congress Party': 'NCP',
    'Rashtriya Janata Dal': 'RJD',
    'Jharkhand Mukti Morcha': 'JMM',
};

export function normalizeParty(party: string): string {
    if (!party) return 'IND';
    // Check alias first
    if (PARTY_ALIASES[party]) return PARTY_ALIASES[party];
    // If already abbreviated, return as-is
    if (party.length <= 6) return party.toUpperCase();
    // Try to find a match
    for (const [full, abbr] of Object.entries(PARTY_ALIASES)) {
        if (party.toLowerCase().includes(full.toLowerCase())) {
            return abbr;
        }
    }
    return party.slice(0, 5).toUpperCase();
}

export function getAlliance(party: string): 'NDA' | 'INDIA' | 'OTHER' {
    const normalized = normalizeParty(party);
    return PARTY_ALLIANCES[normalized] || 'OTHER';
}

// CSV parsing - handles both semicolon and comma delimited
function parseCSVLine(line: string, delimiter: string): string[] {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === delimiter && !inQuotes) {
            result.push(current.trim().replace(/^"|"$/g, ''));
            current = '';
        } else {
            current += char;
        }
    }
    result.push(current.trim().replace(/^"|"$/g, ''));
    return result;
}

// Parse ECI 2024 format (semicolon delimited)
// "State";"Constituency";"Party";"Candidate";"Votes";"State ID";"Constituency ID"
function parse2024CSV(csvText: string): Map<string, ConstituencyResult> {
    const results = new Map<string, ConstituencyResult>();
    const lines = csvText.split('\n').filter(l => l.trim());

    // Group by constituency
    const byConstituency = new Map<string, Candidate[]>();

    for (let i = 1; i < lines.length; i++) {
        const parts = parseCSVLine(lines[i], ';');
        if (parts.length < 5) continue;

        const [state, constituency, party, candidate, votesStr] = parts;
        const votes = parseInt(votesStr.replace(/,/g, '')) || 0;

        const key = `${state}|${constituency.trim()}`;
        if (!byConstituency.has(key)) {
            byConstituency.set(key, []);
        }

        byConstituency.get(key)!.push({
            name: candidate.trim(),
            party: normalizeParty(party),
            votes,
        });
    }

    // Calculate winners
    byConstituency.forEach((candidates, key) => {
        const [state, constituency] = key.split('|');
        candidates.sort((a, b) => b.votes - a.votes);

        const winner = candidates[0];
        const runnerUp = candidates[1] || null;
        const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);
        const margin = runnerUp ? winner.votes - runnerUp.votes : winner.votes;
        const marginPercent = totalVotes > 0 ? (margin / totalVotes) * 100 : 0;

        results.set(constituency.toLowerCase().trim(), {
            state,
            constituency: constituency.trim(),
            winner,
            runnerUp,
            allCandidates: candidates,
            totalVotes,
            margin,
            marginPercent,
        });
    });

    return results;
}

// Parse ECI 2014/2019 format (comma delimited)
// state,pc_name,candidate,sex,age,category,party,party_symbol,general_votes,postal_votes,total_votes,total_electors
function parse2014_2019CSV(csvText: string): Map<string, ConstituencyResult> {
    const results = new Map<string, ConstituencyResult>();
    const lines = csvText.split('\n').filter(l => l.trim());

    // Group by constituency
    const byConstituency = new Map<string, Candidate[]>();

    for (let i = 1; i < lines.length; i++) {
        const parts = parseCSVLine(lines[i], ',');
        if (parts.length < 11) continue;

        const state = parts[0];
        const constituency = parts[1];
        const candidate = parts[2];
        const sex = parts[3];
        const age = parseFloat(parts[4]) || undefined;
        const party = parts[6];
        const totalVotes = parseInt(parts[10].replace(/,/g, '')) || 0;

        const key = `${state}|${constituency.trim()}`;
        if (!byConstituency.has(key)) {
            byConstituency.set(key, []);
        }

        byConstituency.get(key)!.push({
            name: candidate.trim(),
            party: normalizeParty(party),
            votes: totalVotes,
            sex,
            age,
        });
    }

    // Calculate winners
    byConstituency.forEach((candidates, key) => {
        const [state, constituency] = key.split('|');
        candidates.sort((a, b) => b.votes - a.votes);

        const winner = candidates[0];
        const runnerUp = candidates[1] || null;
        const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);
        const margin = runnerUp ? winner.votes - runnerUp.votes : winner.votes;
        const marginPercent = totalVotes > 0 ? (margin / totalVotes) * 100 : 0;

        results.set(constituency.toLowerCase().trim(), {
            state,
            constituency: constituency.trim(),
            winner,
            runnerUp,
            allCandidates: candidates,
            totalVotes,
            margin,
            marginPercent,
        });
    });

    return results;
}

// Cache for loaded data
let electionCache: Map<number, Map<string, ConstituencyResult>> = new Map();
let loadingPromises: Map<number, Promise<Map<string, ConstituencyResult>>> = new Map();

export async function loadElectionData(year: 2014 | 2019 | 2024): Promise<Map<string, ConstituencyResult>> {
    // Return cached data if available
    if (electionCache.has(year)) {
        return electionCache.get(year)!;
    }

    // Return existing promise if loading
    if (loadingPromises.has(year)) {
        return loadingPromises.get(year)!;
    }

    // Load data
    const promise = (async () => {
        try {
            const response = await fetch(`/data/eci_${year}.csv`);
            const csvText = await response.text();

            const results = year === 2024
                ? parse2024CSV(csvText)
                : parse2014_2019CSV(csvText);

            electionCache.set(year, results);
            return results;
        } catch (error) {
            console.error(`Failed to load ${year} election data:`, error);
            return new Map();
        }
    })();

    loadingPromises.set(year, promise);
    return promise;
}

export async function getConstituencyData(
    constituencyName: string,
    year: 2014 | 2019 | 2024 = 2024
): Promise<ConstituencyResult | null> {
    const data = await loadElectionData(year);

    // Try exact match first
    const key = constituencyName.toLowerCase().trim();
    if (data.has(key)) {
        return data.get(key)!;
    }

    // Try partial match
    for (const [name, result] of data) {
        if (name.includes(key) || key.includes(name)) {
            return result;
        }
    }

    return null;
}

export async function getAllConstituencies(year: 2014 | 2019 | 2024 = 2024): Promise<string[]> {
    const data = await loadElectionData(year);
    return Array.from(data.keys()).map(k => {
        const result = data.get(k);
        return result?.constituency || k;
    });
}

export async function getPartiesInConstituency(
    constituencyName: string,
    year: 2014 | 2019 | 2024 = 2024
): Promise<string[]> {
    const result = await getConstituencyData(constituencyName, year);
    if (!result) return [];
    return [...new Set(result.allCandidates.map(c => c.party))];
}

// Get party badge styling
export function getPartyBadgeClass(party: string): string {
    if (!party) return 'bg-slate-100 text-slate-700';
    const p = normalizeParty(party).toUpperCase();

    const alliance = getAlliance(p);
    if (alliance === 'NDA') {
        return 'bg-orange-100 text-orange-700';
    }
    if (alliance === 'INDIA') {
        return 'bg-blue-100 text-blue-700';
    }
    // Regional/Other
    if (['TDP', 'JANASENA', 'JSP', 'YSRCP'].includes(p)) {
        return 'bg-yellow-100 text-yellow-700';
    }
    if (['BJD', 'BRS', 'TRS'].includes(p)) {
        return 'bg-green-100 text-green-700';
    }
    return 'bg-slate-100 text-slate-700';
}

// Alliance colors for map
export const ALLIANCE_COLORS = {
    NDA: '#F5A623',     // Orange
    INDIA: '#5DADE2',   // Light Blue
    OTHER: '#95A5A6',   // Gray
};
