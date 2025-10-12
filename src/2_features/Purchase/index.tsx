'use client';

import clsx from 'clsx';
import type { ReactNode } from 'react';

import { useAppDispatch, useAppSelector } from '@/4_shared/redux/hooks';

import {
  resetPulse,
  selectHasConsentError,
  selectIsConsentChecked,
  selectShouldPulse,
  setConsentError,
  toggleConsent,
} from './redux/purchaseSlice';

export default function Purchase({
  children,
  recommendationAlert,
  purchaseDisclaimer,
}: {
  children: ReactNode;
  recommendationAlert: ReactNode;
  purchaseDisclaimer: ReactNode;
}) {
  const dispatch = useAppDispatch();
  const isConsentChecked = useAppSelector(selectIsConsentChecked);
  const shouldPulse = useAppSelector(selectShouldPulse);
  const hasConsentError = useAppSelector(selectHasConsentError);

  const handlePurchase = () => {
    if (isConsentChecked) {
      // Handle purchase logic
      console.log('Purchase initiated');
      dispatch(resetPulse());
    } else {
      dispatch(setConsentError(true));
    }
  };

  return (
    <div className="flex w-full flex-col gap-5">
      {children}
      <section className="flex w-full flex-col items-start">
        {recommendationAlert}
        <label className="mb-6 flex items-center gap-2.5 sm:mb-8 sm:gap-3 xl:mb-[30px] xl:gap-3">
          <button
            type="button"
            onClick={() => dispatch(toggleConsent())}
            className={clsx(
              'flex h-[30px] w-[30px] flex-shrink-0 items-center justify-center rounded-md border-2 bg-bg-primary transition-colors',
              'sm:h-[30px] sm:w-[30px]',
              'xl:h-8 xl:w-8',
              hasConsentError ? 'border-urgent' : 'border-[#606566]' // уникальный цвет
            )}
            aria-label="Согласие с политикой конфиденциальности"
          >
            {isConsentChecked && (
              <svg
                width="21"
                height="15"
                viewBox="0 0 21 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-accent"
              >
                <path
                  d="M1.5 7.5L7.5 13.5L19.5 1.5"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>

          <p className="w-full text-xs leading-normal text-text-gray sm:text-xs xl:max-w-[605px] xl:text-base xl:leading-tight">
            Я согласен с офертой рекуррентных платежей и Политикой конфиденциальности
          </p>
        </label>

        <button
          type="button"
          onClick={handlePurchase}
          className={clsx(
            'mb-4 flex w-full items-center justify-center gap-2.5 rounded-[20px] bg-accent px-[60px] py-4 font-bold text-lg leading-relaxed text-black transition-opacity hover:opacity-90',
            'sm:mb-5 sm:py-5 sm:text-lg',
            'xl:mb-5 xl:max-w-[352px] xl:py-5 xl:text-xl',
            shouldPulse && 'animate-pulse'
          )}
        >
          Купить
        </button>
        {purchaseDisclaimer}
      </section>
    </div>
  );
}
