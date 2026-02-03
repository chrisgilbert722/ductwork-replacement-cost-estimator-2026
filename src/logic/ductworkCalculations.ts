export interface DuctworkInput {
    homeSize: 'small' | 'medium' | 'large';
    stories: 'one' | 'two';
    ductType: 'flexible' | 'sheetMetal' | 'fiberglass';
    accessibility: 'easy' | 'moderate' | 'difficult';
    newSystem: 'no' | 'yes';
    region: 'low' | 'average' | 'high';
}

export interface DuctworkResult {
    totalLow: number;
    totalHigh: number;
    baseLow: number;
    baseHigh: number;
    materialLow: number;
    materialHigh: number;
    accessLow: number;
    accessHigh: number;
    storySurcharge: number;
    systemTieIn: number;
}

const BASE_COSTS: Record<string, { low: number; high: number }> = {
    small: { low: 2000, high: 4000 },
    medium: { low: 4000, high: 7000 },
    large: { low: 7000, high: 12000 }
};

const MATERIAL_COSTS: Record<string, { low: number; high: number }> = {
    flexible: { low: 0, high: 0 },
    sheetMetal: { low: 1500, high: 4000 },
    fiberglass: { low: 1000, high: 3000 }
};

const STORY_SURCHARGE: { low: number; high: number } = { low: 1000, high: 3000 };

const ACCESSIBILITY_COSTS: Record<string, { low: number; high: number }> = {
    easy: { low: 0, high: 0 },
    moderate: { low: 1000, high: 2000 },
    difficult: { low: 2000, high: 4000 }
};

const NEW_SYSTEM_TIE_IN: { low: number; high: number } = { low: 2000, high: 5000 };

const REGION_MULTIPLIERS: Record<string, number> = {
    low: 0.85,
    average: 1.0,
    high: 1.25
};

export function calculateDuctworkCost(input: DuctworkInput): DuctworkResult {
    const baseCost = BASE_COSTS[input.homeSize];
    const materialCost = MATERIAL_COSTS[input.ductType];
    const accessCost = ACCESSIBILITY_COSTS[input.accessibility];
    const regionMult = REGION_MULTIPLIERS[input.region];

    // Base duct replacement
    let baseLow = baseCost.low;
    let baseHigh = baseCost.high;

    // Material upgrade costs
    let materialLow = materialCost.low;
    let materialHigh = materialCost.high;

    // Accessibility surcharge
    let accessLow = accessCost.low;
    let accessHigh = accessCost.high;

    // Multi-story surcharge
    let storySurcharge = 0;
    let storyLow = 0;
    let storyHigh = 0;
    if (input.stories === 'two') {
        storyLow = STORY_SURCHARGE.low;
        storyHigh = STORY_SURCHARGE.high;
        storySurcharge = Math.round((storyLow + storyHigh) / 2);
    }

    // New HVAC system tie-in
    let systemTieIn = 0;
    let systemLow = 0;
    let systemHigh = 0;
    if (input.newSystem === 'yes') {
        systemLow = NEW_SYSTEM_TIE_IN.low;
        systemHigh = NEW_SYSTEM_TIE_IN.high;
        systemTieIn = Math.round((systemLow + systemHigh) / 2);
    }

    // Calculate totals before region multiplier
    let totalLow = baseLow + materialLow + accessLow + storyLow + systemLow;
    let totalHigh = baseHigh + materialHigh + accessHigh + storyHigh + systemHigh;

    // Apply region multiplier
    totalLow = totalLow * regionMult;
    totalHigh = totalHigh * regionMult;
    baseLow = baseLow * regionMult;
    baseHigh = baseHigh * regionMult;
    materialLow = materialLow * regionMult;
    materialHigh = materialHigh * regionMult;
    accessLow = accessLow * regionMult;
    accessHigh = accessHigh * regionMult;

    return {
        totalLow: Math.round(totalLow),
        totalHigh: Math.round(totalHigh),
        baseLow: Math.round(baseLow),
        baseHigh: Math.round(baseHigh),
        materialLow: Math.round(materialLow),
        materialHigh: Math.round(materialHigh),
        accessLow: Math.round(accessLow),
        accessHigh: Math.round(accessHigh),
        storySurcharge,
        systemTieIn
    };
}

export const defaultValues: DuctworkInput = {
    homeSize: 'medium',
    stories: 'one',
    ductType: 'flexible',
    accessibility: 'moderate',
    newSystem: 'no',
    region: 'average'
};
