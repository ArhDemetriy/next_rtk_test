# План разработки страницы по макету

## 📋 Общие требования

- **Технологии**: Next.js, TypeScript, Tailwind CSS
- **Архитектура**: Feature-Sliced Design (FSD)
- **Стилизация**: Tailwind CSS (конфиг: `app/globals.css`)
- **Семантика**: Использовать семантические HTML-теги
- **Пример**: См. `src/2_features/Offer/index.tsx` для референса

## 🎨 Макеты для реализации

### Адаптивные версии

- **Mobile**: [Figma Mobile](https://www.figma.com/design/bEOITDjm2J2FZUKW0UGkSe/%D0%A2%D0%B5%D1%81%D1%82%D0%BE%D0%B2%D0%BE%D0%B5-Frontend?node-id=7055-258&m=dev)
- **Tablet**: [Figma Tablet](https://www.figma.com/design/bEOITDjm2J2FZUKW0UGkSe/%D0%A2%D0%B5%D1%81%D1%82%D0%BE%D0%B2%D0%BE%D0%B5-Frontend?node-id=7055-257&m=dev)
- **Desktop**: [Figma Desktop](https://www.figma.com/design/bEOITDjm2J2FZUKW0UGkSe/%D0%A2%D0%B5%D1%81%D1%82%D0%BE%D0%B2%D0%BE%D0%B5-Frontend?node-id=7055-90&m=dev)

## ✅ Существующие компоненты

- **Список предложений**: `src/2_features/Offer/index.tsx` ✅

## 🚀 Задачи для выполнения

### Этап 1: Создание компонентов

#### 1.1 Промо-баннер (Promo Banner)

- **Макет**: [Figma Banner](https://www.figma.com/design/bEOITDjm2J2FZUKW0UGkSe/%D0%A2%D0%B5%D1%81%D1%82%D0%BE%D0%B2%D0%BE%D0%B5-Frontend?node-id=7065-2&m=dev)
- **Описание**: Баннер с таймером "Успейте открыть пробную неделю"
- **Поведение**: Fixed позиционирование, прижат к верху экрана
- **Путь**: `src/2_features/PromoBanner/index.tsx`

#### 1.2 Заголовок страницы

- **Описание**: Заголовок над main блоком
- **Путь**: `src/2_features/PageTitle/index.tsx`

#### 1.3 Карточки тарифов (Pricing Cards)

- **Макет**: [Figma Main](https://www.figma.com/design/bEOITDjm2J2FZUKW0UGkSe/%D0%A2%D0%B5%D1%81%D1%82%D0%BE%D0%B2%D0%BE%D0%B5-Frontend?node-id=7055-13&m=dev)
- **Описание**: Используется существующий компонент `Offer` с RTK Query
- **Путь**: `src/2_features/Offer/index.tsx` ✅

#### 1.4 Блок изображения

- **Макет**: [Figma Image](https://www.figma.com/design/bEOITDjm2J2FZUKW0UGkSe/%D0%A2%D0%B5%D1%81%D1%82%D0%BE%D0%B2%D0%BE%D0%B5-Frontend?node-id=7055-85&t=pcBJmxJGFq4N5knf-4)
- **Изображение**: `public/freepik-export-20240531103402atHS 12.png`
- **Компонент**: Next.js Image
- **Путь**: `src/2_features/ProductImage/index.tsx`

#### 1.5 Гарантия возврата денег

- **Макет**: [Figma Guarantee](https://www.figma.com/design/bEOITDjm2J2FZUKW0UGkSe/%D0%A2%D0%B5%D1%81%D1%82%D0%BE%D0%B2%D0%BE%D0%B5-Frontend?node-id=7055-9&m=dev)
- **Описание**: Блок с гарантией возврата 30 дней
- **Особенности**: Зеленая кнопка = стилизованная ссылка на `www.google.com`
- **Путь**: `src/2_features/MoneyBackGuarantee/index.tsx`

#### 1.6 Блок покупки (Purchase Feature)

- **Описание**: Объединяет 4 подкомпонента в одну feature
- **Подблоки**:
  1. **RecommendationAlert** - [Figma Purchase Warning](https://www.figma.com/design/bEOITDjm2J2FZUKW0UGkSe/%D0%A2%D0%B5%D1%81%D1%82%D0%BE%D0%B2%D0%BE%D0%B5-Frontend?node-id=7055-79&m=dev)
     - Информационный блок с иконкой: "Следуя плану на 3 месяца..."
     - Путь: `src/3_entities/Purchase/RecommendationAlert/index.tsx`
  2. **PrivacyConsent** - [Figma Privacy Checkbox](https://www.figma.com/design/bEOITDjm2J2FZUKW0UGkSe/%D0%A2%D0%B5%D1%81%D1%82%D0%BE%D0%B2%D0%BE%D0%B5-Frontend?node-id=7055-72&m=dev)
     - Чекбокс с согласием на политику конфиденциальности
     - Путь: `src/3_entities/Purchase/PrivacyConsent/index.tsx`
  3. **BuyButton** - [Figma Buy Button](https://www.figma.com/design/bEOITDjm2J2FZUKW0UGkSe/%D0%A2%D0%B5%D1%81%D1%82%D0%BE%D0%B2%D0%BE%D0%B5-Frontend?node-id=7055-77&m=dev)
     - Кнопка "Купить"
     - Путь: `src/3_entities/Purchase/BuyButton/index.tsx`
  4. **PurchaseDisclaimer** - Текст с условиями использования (мелкий шрифт)
     - Путь: `src/3_entities/Purchase/PurchaseDisclaimer/index.tsx`
- **Основной компонент**: `src/2_features/Purchase/index.tsx`
- **Особенности**: Если не нажата галочка выше кнопки, кнопка должна быть disabled. disabled состояние добавляет кнопке прозрачность 0.7

### Этап 2: Сборка страницы

#### 2.1 Интеграция компонентов

- **Файл**: `app/page.tsx`
- **Порядок компонентов**:
  1. PromoBanner (fixed)
  2. PageTitle
  3. Offer (тарифные планы с сервера)
  4. ProductImage
  5. MoneyBackGuarantee
  6. Purchase

#### 2.2 Адаптивность

- Проверить соответствие макетам для mobile/tablet/desktop
- Убедиться в корректном отображении на всех устройствах

## 📁 Структура файлов

```
src/2_features/
├── PromoBanner/
│   └── index.tsx
├── PageTitle/
│   └── index.tsx
├── ProductImage/
│   └── index.tsx
├── MoneyBackGuarantee/
│   └── index.tsx
├── Purchase/
│   └── index.tsx
└── Offer/ (существующий)
    └── index.tsx
src/3_entities/
└── Purchase/
    ├── RecommendationAlert/
    │   └── index.tsx
    ├── PrivacyConsent/
    │   └── index.tsx
    ├── BuyButton/
    │   └── index.tsx
    └── PurchaseDisclaimer/
        └── index.tsx
```

## 🎯 Критерии готовности

- [ ] Все компоненты созданы согласно макетам
- [ ] Использован Next.js Image для изображений
- [ ] Применен Tailwind CSS для стилизации
- [ ] Семантическая разметка
- [ ] Адаптивный дизайн (mobile/tablet/desktop)
- [ ] PromoBanner зафиксирован вверху страницы
- [ ] Страница собрана в `app/page.tsx`

## 🔧 Технические детали

### Компоненты для создания

1. ✅ **PromoBanner** - фиксированный баннер с таймером вверху страницы
2. ✅ **PageTitle** - заголовок страницы
3. ✅ **Offer** - виджет со списком тарифных планов (используется существующий с RTK Query)
4. ✅ **ProductImage** - изображение продукта с Next.js Image
5. ✅ **MoneyBackGuarantee** - блок гарантии возврата денег с зеленой кнопкой-ссылкой
6. ✅ **Purchase** - комплексный блок покупки (4 подкомпонента)
   - ✅ RecommendationAlert - информационный блок с рекомендацией
   - ✅ PrivacyConsent - чекбокс согласия на политику конфиденциальности
   - ✅ BuyButton - кнопка покупки
   - ✅ PurchaseDisclaimer - текст с условиями использования

### Особенности реализации

- Все компоненты в папке `src/2_features/`
- Использование Tailwind CSS для стилизации
- Семантическая HTML-разметка
- Адаптивный дизайн для всех устройств
- Next.js Image для оптимизации изображений
