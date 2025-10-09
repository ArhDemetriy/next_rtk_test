import clsx from 'clsx';

export function OfferCard({
  type,
  fullPrice,
  price,
  period,
  text,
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
}) {
  // Вычисляем процент скидки
  const discount = Math.round(((fullPrice - price) / fullPrice) * 100);

  return (
    <div className="@container relative h-full w-full">
      <div
        className={clsx(
          'bg-secondary flex w-full flex-col items-start justify-center gap-4 overflow-hidden rounded-[20px] border-2 pt-5 pr-4 pb-5 pl-5 @[343px]:pl-[30px] @[748px]:items-end @[748px]:justify-center @[748px]:gap-4 @[748px]:rounded-[34px] @[748px]:pt-[30px] @[748px]:pr-20 @[748px]:pb-[26px] @[748px]:pl-[19px]',
          '[@container_(max-width:287px)]:h-full [@container_(max-width:287px)]:items-center [@container_(max-width:287px)]:gap-4 [@container_(max-width:287px)]:rounded-[40px] [@container_(max-width:287px)]:pt-[70px] [@container_(max-width:287px)]:pr-[21px] [@container_(max-width:287px)]:pb-[26px] [@container_(max-width:287px)]:pl-[21px]',
          type === 'accent' ? 'border-accent' : 'border-border-primary'
        )}
      >
        {/* Основной контент */}
        <div className="flex w-full shrink-0 items-center justify-between gap-[30px] @[343px]:gap-[50px] @[748px]:justify-center @[748px]:gap-10 [@container_(max-width:287px)]:flex-col [@container_(max-width:287px)]:items-center [@container_(max-width:287px)]:gap-10">
          {/* Левая часть: период и цены */}
          <div className="flex flex-1 flex-col items-start justify-center gap-3 @[343px]:gap-4 @[748px]:flex-none @[748px]:items-center @[748px]:gap-4 [@container_(max-width:287px)]:flex-none [@container_(max-width:287px)]:items-center [@container_(max-width:287px)]:gap-[30px]">
            {/* Период */}
            <p className="font-medium font-sans text-xl-mobile leading-normal whitespace-nowrap text-text-primary @[343px]:text-xl-tablet @[748px]:text-3xl-desktop [@container_(max-width:287px)]:text-3xl-desktop">
              {period}
            </p>

            {/* Цены */}
            <div className="flex shrink-0 flex-col items-end [@container_(max-width:287px)]:items-end">
              {/* Актуальная цена */}
              <p
                className={clsx(
                  'font-sans font-semibold text-5xl-mobile leading-none whitespace-nowrap @[343px]:text-4xl-tablet @[748px]:text-5xl-desktop [@container_(max-width:287px)]:text-5xl-desktop',
                  type === 'accent' ? 'text-accent' : 'text-text-primary'
                )}
              >
                {price.toLocaleString('ru-RU')} ₽
              </p>

              {/* Старая цена с перечеркиванием */}
              <p className="font-normal font-sans text-lg-mobile leading-normal whitespace-nowrap text-text-tertiary line-through @[343px]:text-lg-tablet @[748px]:text-2xl-desktop [@container_(max-width:287px)]:text-2xl-desktop">
                {fullPrice.toLocaleString('ru-RU')} ₽
              </p>
            </div>
          </div>

          {/* Правая часть: текст */}
          <p className="flex-1 py-2.5 text-left font-normal font-sans text-lg-mobile leading-relaxed text-text-primary @[343px]:text-base-tablet @[748px]:w-[328px] @[748px]:flex-none @[748px]:py-2.5 @[748px]:text-left @[748px]:text-base-desktop [@container_(max-width:287px)]:w-[204px] [@container_(max-width:287px)]:flex-none [@container_(max-width:287px)]:py-2.5 [@container_(max-width:287px)]:text-left [@container_(max-width:287px)]:text-base-desktop">
            {text}
          </p>
        </div>

        <div className="absolute top-0 right-0 left-0 flex w-full items-center justify-end pr-4 @[343px]:pr-5 @[748px]:justify-between @[748px]:pr-7 @[748px]:pl-[40px] [@container_(max-width:287px)]:justify-between [@container_(max-width:287px)]:pr-7 [@container_(max-width:287px)]:pl-[40px]">
          <div className="mr-2.5 flex items-center justify-center gap-2.5 overflow-hidden rounded-b-[6px] bg-urgent p-1 @[343px]:rounded-b-[8px] @[748px]:mr-0 @[748px]:px-2 @[748px]:py-[5px] [@container_(max-width:287px)]:mr-0 [@container_(max-width:287px)]:rounded-b-[8px] [@container_(max-width:287px)]:px-2 [@container_(max-width:287px)]:py-[5px]">
            <p className="font-sans text-base-mobile leading-relaxed whitespace-nowrap text-text-primary @[343px]:text-base-tablet @[748px]:text-xl-desktop [@container_(max-width:287px)]:text-xl-desktop">
              -{discount}%
            </p>
          </div>

          {type === 'accent' && (
            <p className="self-end font-medium font-sans text-base-mobile leading-relaxed tracking-wide whitespace-nowrap text-accent @[343px]:text-lg-tablet @[748px]:self-auto @[748px]:text-xl-desktop [@container_(max-width:287px)]:hidden">
              хит!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
