import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import partition from 'lodash-es/partition';

interface Tariff {
  /** составной ID. Бэку отправляются обе части id. */
  id: {
    /** значение ID приходящее с сервера */
    value: string;
    /** тип тарифа, необходим для разделения коллизий между best и regular тарифами. */
    type: 'best' | 'regular';
  };
  /** период тарифа */
  period: string;
  /** цена тарифа со скидкой */
  price: number;
  /** цена тарифа без скидки */
  full_price: number;
  /** выбран по дефолту при первой загрузке страницы. У тарифа большая плашка в десктоп версии. */
  is_best: boolean;
  /** текст тарифа */
  text: string;
}

// Интерфейс для данных, приходящих с сервера
interface TariffFromServer {
  id: string;
  period: string;
  price: number;
  full_price: number;
  is_best: boolean;
  text: string;
}

export const fitHubApiSlice = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: 'https://t-core.fit-hub.pro' }),
  reducerPath: 'fitHubApi',
  tagTypes: ['FitHub'],
  endpoints: build => ({
    getTariffs: build.query<{ best: Tariff[]; regular: Tariff[] }, void, TariffFromServer[]>({
      query: () => '/Test/GetTariffs',
      transformResponse(baseQueryReturnValue) {
        const tariffs = baseQueryReturnValue.slice().reverse();
        const [bestRaw, regularRaw] = partition(tariffs, 'is_best');

        // Преобразуем ID в составной формат для best тарифов
        const best: Tariff[] = bestRaw.map(tariff => ({
          ...tariff,
          id: {
            value: tariff.id,
            type: 'best' as const,
          },
        }));

        // Преобразуем ID в составной формат для regular тарифов
        const regular: Tariff[] = regularRaw.map(tariff => ({
          ...tariff,
          id: {
            value: tariff.id,
            type: 'regular' as const,
          },
        }));

        return { best, regular };
      },
    }),
  }),
});

export const { useGetTariffsQuery } = fitHubApiSlice;
