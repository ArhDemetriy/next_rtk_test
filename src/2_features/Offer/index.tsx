'use client';

import { OfferCard } from '@/3_entites/Offer/Card';

import { useGetTariffsQuery } from './redux/fitHubApiSlice';

export function Offer() {
  const { data, isLoading, isError } = useGetTariffsQuery();
  if (isLoading || isError) return null;

  return (
    <div className="@container mt-10 w-full max-w-[1500px] px-4">
      <div className="flex w-full flex-col gap-1.5 overflow-y-auto @[343px]:gap-2 @[748px]:grid @[748px]:grid-cols-3 @[748px]:gap-3">
        {data?.best.map(({ full_price, price, period, text, id }) => (
          <div key={id} className="@[748px]:col-span-3">
            <OfferCard type="accent" fullPrice={full_price} price={price} period={period} text={text} />
          </div>
        ))}
        {data?.regular.map(({ full_price, price, period, text, id }) => (
          <div key={id} className="@[748px]:col-span-1">
            <OfferCard type="regular" fullPrice={full_price} price={price} period={period} text={text} />
          </div>
        ))}
      </div>
    </div>
  );
}
