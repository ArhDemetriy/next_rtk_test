'use client';

import clsx from 'clsx';
import { useEffect, useState } from 'react';

import { getPromoEndTime } from '@/4_shared/utils';

/** Составной ID тарифа */
export interface TariffId {
  /** значение ID приходящее с сервера */
  value: string;
  /** тип тарифа, необходим для разделения коллизий между best и regular тарифами. */
  type: 'best' | 'regular';
}

const PROMO_END_ANIMATION_TIME = 1000;

const FRAME_LENGTH = 10;

export function OfferCard({
  type,
  fullPrice,
  price,
  period,
  text,
  id,
  isSelected,
  onSelect,
}: {
  /** период тарифа */
  period: string;
  /** цена тарифа со скидкой */
  price: number;
  /** цена тарифа без скидки */
  fullPrice: number;
  /** текст тарифа */
  text: string;
  type: 'accent' | 'regular';
  /** ID тарифа */
  id: TariffId;
  /** выбрана ли карточка */
  isSelected: boolean;
  /** обработчик выбора */
  onSelect: () => void;
}) {
  const { displayPrice, discount, isPromoActive, isAnimating } = useAnimatedPrice({ price, fullPrice });

  return (
    <label className="block h-full w-full cursor-pointer" onClick={onSelect}>
      <input
        type="radio"
        className="sr-only"
        checked={isSelected}
        readOnly
        name="tariff"
        value={`${id.type}-${id.value}`}
      />
      <div
        className={clsx(
          'bg-secondary relative flex h-full w-full flex-col items-start justify-center gap-4 overflow-hidden rounded-[20px] border-2 pt-5 pr-4 pb-5 pl-5 transition-colors sm:rounded-[20px] sm:pt-5 sm:pr-4 sm:pb-5 sm:pl-[30px]',
          type === 'accent' ? 'xl:rounded-[34px]' : 'xl:rounded-[40px]',
          isSelected ? 'border-accent' : 'border-border-primary',
          type === 'accent'
            ? 'xl:pt-[30px] xl:pr-20 xl:pb-[26px] xl:pl-[19px]'
            : 'xl:px-[21px] xl:pt-[70px] xl:pb-[26px]',
          type === 'accent' ? 'xl:flex-row xl:items-center xl:justify-center xl:gap-10' : 'xl:flex-col xl:items-center'
        )}
      >
        <div
          className={clsx(
            'flex w-full shrink-0 items-center justify-between gap-[30px] sm:gap-[50px]',
            type === 'accent' ? 'xl:justify-center xl:gap-10' : 'xl:flex-col xl:items-center xl:gap-10'
          )}
        >
          <div
            className={clsx(
              'flex flex-1 flex-col items-start justify-center gap-3 sm:gap-4',
              type === 'accent' ? 'xl:flex-none xl:items-center xl:gap-4' : 'xl:flex-none xl:items-center xl:gap-[30px]'
            )}
          >
            <p className="font-medium font-sans text-xl-mobile leading-normal whitespace-nowrap text-text-primary sm:text-xl-tablet xl:text-3xl-desktop">
              {period}
            </p>

            <div className="flex shrink-0 flex-col-reverse items-end">
              <div className="overflow-hidden">
                <p
                  className={clsx(
                    'font-normal font-sans text-lg-mobile leading-normal whitespace-nowrap text-text-tertiary line-through sm:text-lg-tablet xl:text-2xl-desktop',
                    'animate-out ease-in-out animation-duration-1000 fill-mode-forwards slide-out-to-top',
                    isAnimating ? 'running' : 'paused',
                    !isPromoActive && 'opacity-0'
                  )}
                >
                  {fullPrice.toLocaleString('ru-RU')} ₽
                </p>
              </div>
              <p
                className={clsx(
                  'relative font-sans font-semibold text-5xl-mobile leading-none whitespace-nowrap transition-colors sm:text-4xl-tablet xl:text-5xl-desktop',
                  isSelected ? 'text-accent' : 'text-text-primary'
                )}
              >
                {displayPrice.toLocaleString('ru-RU')} ₽
              </p>
            </div>
          </div>

          <p
            className={clsx(
              'flex-1 py-2.5 text-left font-normal font-sans text-lg-mobile leading-relaxed text-text-primary sm:text-base-tablet',
              type === 'accent'
                ? 'xl:w-[328px] xl:flex-none xl:py-2.5 xl:text-left xl:text-base-desktop'
                : 'xl:w-[204px] xl:flex-none xl:py-2.5 xl:text-left xl:text-base-desktop'
            )}
          >
            {text}
          </p>
        </div>

        <div className="absolute top-0 right-0 left-0 flex w-full items-center justify-end pr-4 sm:pr-5 xl:justify-between xl:pr-7 xl:pl-[40px]">
          {discount ? (
            <div className="mr-2.5 flex items-center justify-center gap-2.5 overflow-hidden rounded-b-[6px] bg-urgent p-1 sm:rounded-b-[8px] xl:mr-0 xl:rounded-b-[8px] xl:px-2 xl:py-[5px]">
              <p className="font-sans text-base-mobile leading-relaxed whitespace-nowrap text-text-primary sm:text-base-tablet xl:text-xl-desktop">
                -{discount}%
              </p>
            </div>
          ) : (
            <div />
          )}
          {type === 'accent' && (
            <p
              className={clsx(
                'self-end font-medium font-sans text-base-mobile leading-relaxed tracking-wide whitespace-nowrap transition-colors sm:text-lg-tablet xl:self-auto xl:text-xl-desktop',
                isSelected ? 'text-accent' : 'text-text-primary'
              )}
            >
              хит!
            </p>
          )}
        </div>
      </div>
    </label>
  );
}

function useAnimatedPrice({ price, fullPrice }: { price: number; fullPrice: number }) {
  const [displayPrice, setDisplayPrice] = useState(price);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;
    let timeoutId: NodeJS.Timeout | null = null;

    const animate = () => {
      const promoEndTime = getPromoEndTime();
      if (!promoEndTime) {
        setDisplayPrice(fullPrice);
        setIsAnimating(false);
        return;
      }

      const timeLeft = Math.max(0, promoEndTime - Date.now());
      const shouldAnimate = timeLeft > 0 && timeLeft <= PROMO_END_ANIMATION_TIME;

      if (shouldAnimate) {
        const progress = 1 - timeLeft / PROMO_END_ANIMATION_TIME;
        const animatedPrice = Math.floor(price + (fullPrice - price) * progress);
        setDisplayPrice(animatedPrice);
        setIsAnimating(true);

        // Следующий кадр на следующем фрейме (60 FPS)
        rafId = requestAnimationFrame(animate);
      } else if (timeLeft === 0) {
        setDisplayPrice(fullPrice);
        setIsAnimating(false);
      } else {
        setDisplayPrice(price);
        setIsAnimating(false);

        // Запланировать старт анимации
        timeoutId = setTimeout(() => {
          rafId = requestAnimationFrame(animate);
        }, timeLeft - PROMO_END_ANIMATION_TIME);
      }
    };

    animate();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [price, fullPrice]);

  const isPromoActive = displayPrice !== fullPrice;
  const discount = isPromoActive ? Math.round(((fullPrice - displayPrice) / fullPrice) * 100) : 0;

  return { displayPrice, discount, isPromoActive, isAnimating } as const;
}
