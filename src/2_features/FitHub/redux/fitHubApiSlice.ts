import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

interface Tariff {
  id: string;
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

export const fitHubApiSlice = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: 'https://t-core.fit-hub.pro' }),
  reducerPath: 'fitHubApi',
  tagTypes: ['FitHub'],
  endpoints: build => ({
    getTariffs: build.query<Tariff[], void>({
      query: () => '/Test/GetTariffs',
    }),
  }),
});

export const { useGetTariffsQuery } = fitHubApiSlice;
