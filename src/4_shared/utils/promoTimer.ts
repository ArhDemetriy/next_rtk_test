'use client';

const PROMO_END_KEY = 'promoEndTimestamp';
const PROMO_DURATION_MS = 2 * 60 * 1000;

let cachedEndTime: number | undefined;
export function getPromoEndTime() {
  if (cachedEndTime) return cachedEndTime;

  try {
    if (typeof window === 'undefined') return;
    if (typeof localStorage?.getItem !== 'function') return;
  } catch (error) {
    console.error('getPromoEndTime', error);
    return;
  }

  const endTime = parseInt(localStorage.getItem(PROMO_END_KEY) ?? '');
  if (isNaN(endTime)) {
    const newEndTime = Date.now() + PROMO_DURATION_MS;
    localStorage.setItem(PROMO_END_KEY, newEndTime.toString());
    cachedEndTime = newEndTime;
  } else {
    cachedEndTime = endTime;
  }
  return cachedEndTime;
}
