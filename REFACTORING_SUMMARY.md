# Итоги рефакторинга блока предложений и оплаты

## Выполненные изменения

### 1. Redux Slice для управления формой покупки

**Файл:** `src/2_features/Purchase/redux/purchaseSlice.ts`

Создан централизованный store для управления состоянием:

- `selectedTariffId` - ID выбранного тарифа
- `isConsentChecked` - состояние чекбокса согласия
- `shouldPulse` - триггер анимации пульсации кнопки
- `hasConsentError` - флаг ошибки валидации чекбокса

**Actions:**

- `selectTariff(id)` - выбор тарифа
- `toggleConsent()` - переключение чекбокса
- `setConsentError(flag)` - установка ошибки
- `triggerPulse()` - запуск анимации
- `resetPulse()` - сброс анимации

### 2. Рефакторинг OfferCard

**Файл:** `src/3_entities/Offer/Card/index.tsx`

**Изменения:**

- ✅ Заменены все `@container` queries на media queries (`sm:*`, `xl:*`)
- ✅ Добавлены пропсы: `id`, `isSelected`, `onSelect`
- ✅ Карточка обёрнута в `<label>` со скрытым `<input type="radio">`
- ✅ Визуальная индикация выбора через `ring-2 ring-accent`
- ✅ Разные `borderRadius` для desktop:
  - Best (accent): `xl:rounded-[34px]`
  - Regular: `xl:rounded-[40px]`
- ✅ Разная раскладка контента на desktop:
  - Best: горизонтальная (`xl:flex-row`)
  - Regular: вертикальная (остаётся `flex-col`)

### 3. Рефакторинг Offer

**Файл:** `src/2_features/Offer/index.tsx`

**Изменения:**

- ✅ Убрана `@container` обёртка
- ✅ Подключён Redux через `useAppDispatch` и `useAppSelector`
- ✅ При монтировании автоматически выбирается первый тариф из `best`
- ✅ Layout:
  - Mobile/Tablet: вертикальная колонка (`flex-col`)
  - Desktop: grid с 3 колонками (`xl:grid xl:grid-cols-3`)
  - Best карточка занимает все 3 колонки (`xl:col-span-3`)
- ✅ При клике на карточку запускается анимация кнопки

### 4. Рефакторинг Purchase

**Файл:** `src/2_features/Purchase/index.tsx`

**Изменения:**

- ✅ Подключён Redux вместо локального `useState`
- ✅ Чекбокс и кнопка реализованы напрямую в компоненте
- ✅ Анимация пульсации на кнопке при выборе карточки
- ✅ Валидация: при клике "Купить" без согласия показывается красный border у чекбокса
- ✅ Сброс анимации через `onAnimationEnd`

**Удалённые компоненты:**

- ❌ `src/3_entities/Purchase/BuyButton/index.tsx`
- ❌ `src/3_entities/Purchase/PrivacyConsent/index.tsx`

**Сохранённые компоненты:**

- ✅ `RecommendationAlert` - информационный блок
- ✅ `PurchaseDisclaimer` - текст с условиями

### 5. Интеграция в Redux Store

**Файл:** `src/0_app/redux/store.ts`

Добавлен `purchaseSlice` в `combineSlices`.

## Брейкпоинты

- **Mobile** (default): < 375px
- **Tablet** (`sm:`): ≥ 375px
- **Desktop** (`xl:`): ≥ 1280px

## Поведение

1. **Выбор тарифа:**
   - По умолчанию выбран первый тариф из массива `best`
   - При клике на любую карточку она выделяется `ring-accent`
   - Запускается анимация пульсации на кнопке "Купить"

2. **Валидация:**
   - Чекбокс по умолчанию включён
   - При попытке купить без согласия показывается красный border
   - При включении чекбокса ошибка исчезает

3. **Анимация:**
   - Используется стандартная `animate-pulse` из Tailwind
   - Автоматически сбрасывается после завершения

## Архитектура

Реализация следует принципам:

- **Feature-Sliced Design**: компоненты разделены по слоям
- **Single Source of Truth**: состояние в Redux
- **Composition**: форма собрана из переиспользуемых частей
- **Accessibility**: использованы семантичные элементы (`label`, `input[type="radio"]`)
