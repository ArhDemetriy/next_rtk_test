'use client';

import clsx from 'clsx';
import { useEffect, useState } from 'react';

import { getPromoEndTime } from '@/4_shared/utils/promoTimer';

export default function PromoBanner() {
  const [time, setTime] = useState(getRemainingTime(0));

  useEffect(() => {
    const interval = setInterval(() => {
      const time = getRemainingTime(getPromoEndTime());
      setTime(time);
      if (time.minutes === 0 && time.seconds === 0) clearInterval(interval);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Вычисляем общее количество секунд
  const totalSeconds = time.minutes * 60 + time.seconds;

  return (
    <div className="flex flex-col items-center gap-1 bg-special-green px-4 py-2 xl:px-0">
      <p className="text-center font-semibold text-lg-mobile leading-relaxed text-text-primary sm:text-xl-tablet xl:text-2xl-desktop">
        Успейте открыть пробную неделю
      </p>
      <div
        className={clsx(
          `flex items-center justify-center gap-2`,
          totalSeconds > 30 && 'text-warning',
          totalSeconds <= 30 && totalSeconds > 0 && 'animate-pulse text-urgent'
        )}
      >
        <Star />
        <div className="flex items-center gap-1.5 font-bold font-serif text-4xl-mobile leading-tight uppercase sm:text-3xl-tablet xl:text-4xl-desktop">
          <span>{String(time.minutes).padStart(2, '0')}</span>
          <span>:</span>
          <span>{String(time.seconds).padStart(2, '0')}</span>
        </div>
        <Star />
      </div>
    </div>
  );
}

const Star = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M7 0L8.08 4.22L12 5.09L9.18 7.69L9.99 11.5L7 9.27L4.01 11.5L4.82 7.69L2 5.09L5.92 4.22L7 0Z"
      fill="currentColor"
    />
  </svg>
);

export function getRemainingTime(promoEndTime: number = 0): { minutes: number; seconds: number } {
  const diff = promoEndTime - Date.now();
  if (diff <= 0) return { minutes: 0, seconds: 0 };

  const totalSeconds = Math.floor(diff / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return { minutes, seconds };
}
