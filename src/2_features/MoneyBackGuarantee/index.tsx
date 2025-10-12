export default function MoneyBackGuarantee() {
  return (
    <section className="mb-10 w-full">
      <div className="flex flex-col gap-2.5 rounded-[20px] border border-border-primary p-3 sm:gap-2.5 sm:rounded-[20px] sm:p-3 xl:gap-[30px] xl:rounded-[30px] xl:p-5">
        <a
          href="https://www.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center justify-center gap-2.5 rounded-[30px] border border-success bg-bg-tertiary px-[18px] pt-2.5 pb-3 sm:px-[18px] sm:pt-2.5 sm:pb-3 xl:px-[30px] xl:pt-4 xl:pb-[18px]"
        >
          <span className="font-medium text-xl-mobile leading-normal text-success sm:text-xl-tablet xl:text-[28px]">
            гарантия возврата 30 дней
          </span>
        </a>

        <p className="w-full text-base-mobile leading-relaxed text-text-secondary sm:text-base-tablet xl:text-2xl-desktop">
          Мы уверены, что наш план сработает для тебя и ты увидишь видимые результаты уже через 4 недели! Мы даже готовы
          полностью вернуть твои деньги в течение 30 дней с момента покупки, если ты не получишь видимых результатов.
        </p>
      </div>
    </section>
  );
}
