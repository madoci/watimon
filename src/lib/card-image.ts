import type { CardInfo } from './database/types';

export const CARD_SIZE_RATIO = 1024 / 1418;

export function getImage(card: CardInfo) {
    return new URL(`./assets/local/cards-front/tmp/card-${card.id}.webp`, import.meta.url).href;
}
