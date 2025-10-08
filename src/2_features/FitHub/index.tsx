'use client';

import { useGetTariffsQuery } from './redux/fitHubApiSlice';

export function FitHub() {
  const { data, isLoading, isError } = useGetTariffsQuery();
  return <pre>{JSON.stringify(data, undefined, 4)}</pre>;
}
