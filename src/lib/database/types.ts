type Enum<T extends object> = T extends { [K in keyof T]: infer U } ? U : never;

export type Rarity = Enum<typeof RARITY>;
export type Effect = Enum<typeof EFFECT>;

export interface CardInfo {
    id: number;
    name: string;
    rarity: Rarity;
    effect?: Effect;
}

export interface PackInfo {
    name: string;
    distribution: { [K in Rarity]?: number }[];
}

export const RARITY = {
    common: 'common',
    rare: 'rare',
    mythic: 'mythic',
} as const;

export const EFFECT = {
    foil: 'foil',
    rainbow: 'rainbow',
    sunshine: 'sunshine',
} as const;
