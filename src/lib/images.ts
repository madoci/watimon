import type { PackKey } from './database/packs';
import type { CardInfo } from './database/types';
import { ASSET_DIRECTORY } from './utils/environment';

export const CARD_SIZE_RATIO = 1024 / 1418;
export const PACK_SIZE_RATIO = 400 / 731;

export function getCardFrontImage(card: CardInfo) {
    return new URL(`./assets/${ASSET_DIRECTORY}/cards/card-${card.id}.webp`, import.meta.url).href;
}

export function getCardBackImage() {
    return new URL(`./assets/${ASSET_DIRECTORY}/cards/card-back.png`, import.meta.url).href;
}

export function getPackImage(packKey: PackKey) {
    return new URL(`./assets/${ASSET_DIRECTORY}/packs/pack-${packKey}.png`, import.meta.url).href;
}

export function getFavicon() {
    return new URL(`./assets/${ASSET_DIRECTORY}/favicon.svg`, import.meta.url).href;
}
