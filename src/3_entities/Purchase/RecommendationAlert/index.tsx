export default function RecommendationAlert() {
  return (
    <div className="mb-5 flex w-full gap-1.5 rounded-2xl bg-bg-tertiary px-3 py-3.5 sm:gap-1.5 sm:rounded-[20px] sm:px-5 sm:py-3.5 xl:max-w-[475px] xl:gap-2 xl:px-5 xl:py-[18px]">
      {/* Alert icon */}
      <svg
        width="22"
        height="24"
        viewBox="0 0 24 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0 text-accent sm:h-6 sm:w-[22px] xl:h-[26px] xl:w-6"
      >
        <path d="M12 5L12 17.75" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <circle cx="12" cy="23" r="1.5" fill="currentColor" />
      </svg>

      {/* Text */}
      <p className="w-full text-xs leading-[1.3] text-white sm:text-xs xl:max-w-[427px] xl:text-base">
        Следуя плану на 3 месяца и более, люди получают в 2 раза лучший результат, чем за 1 месяц
      </p>
    </div>
  );
}
