'use client';

import { useEffect } from 'react';

import { OfferCard } from '@/3_entities/Offer/Card';
import { useAppDispatch, useAppSelector } from '@/4_shared/redux/hooks';

import { type TariffId, selectSelectedTariffId, selectTariff, triggerPulse } from '../Purchase/redux/purchaseSlice';
import { useGetTariffsQuery } from './redux/fitHubApiSlice';

// Вспомогательная функция для сравнения составных ID
function isSameTariffId(id1: TariffId | null, id2: TariffId): boolean {
  if (!id1) return false;
  return id1.value === id2.value && id1.type === id2.type;
}

export function Offer() {
  const { data, isLoading, isError } = useGetTariffsQuery();
  const dispatch = useAppDispatch();
  const selectedTariffId = useAppSelector(selectSelectedTariffId);

  // Установить первый тариф из best как дефолтный при загрузке
  useEffect(() => {
    if (data?.best[0] && !selectedTariffId) {
      dispatch(selectTariff(data.best[0].id));
    }
  }, [data, selectedTariffId, dispatch]);

  if (isLoading || isError) return null;

  const handleSelect = (id: TariffId) => {
    dispatch(selectTariff(id));
    dispatch(triggerPulse());
  };

  return (
    <div className="flex w-full flex-col gap-1.5 overflow-y-auto sm:gap-2 xl:grid xl:grid-cols-3 xl:gap-3">
      {data?.best.map(({ full_price, price, period, text, id }) => (
        <div key={`${id.type}-${id.value}`} className="xl:col-span-3">
          <OfferCard
            type="accent"
            fullPrice={full_price}
            price={price}
            period={period}
            text={text}
            id={id}
            isSelected={isSameTariffId(selectedTariffId, id)}
            onSelect={() => handleSelect(id)}
          />
        </div>
      ))}
      {data?.regular.map(({ full_price, price, period, text, id }) => (
        <div key={`${id.type}-${id.value}`} className="xl:col-span-1">
          <OfferCard
            type="regular"
            fullPrice={full_price}
            price={price}
            period={period}
            text={text}
            id={id}
            isSelected={isSameTariffId(selectedTariffId, id)}
            onSelect={() => handleSelect(id)}
          />
        </div>
      ))}
    </div>
  );
}
