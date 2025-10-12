import type { PayloadAction } from '@reduxjs/toolkit';

import { createAppSlice } from '@/4_shared/redux/createAppSlice';

/** Составной ID тарифа */
export interface TariffId {
  /** значение ID приходящее с сервера */
  value: string;
  /** тип тарифа, необходим для разделения коллизий между best и regular тарифами. */
  type: 'best' | 'regular';
}

interface PurchaseSliceState {
  /** ID выбранного тарифа */
  selectedTariffId: TariffId | null;
  /** Состояние чекбокса согласия */
  isConsentChecked: boolean;
  /** Триггер анимации пульсации кнопки */
  shouldPulse: boolean;
  /** Показывать ли ошибку валидации чекбокса */
  hasConsentError: boolean;
}

const initialState: PurchaseSliceState = {
  selectedTariffId: null,
  isConsentChecked: true,
  shouldPulse: false,
  hasConsentError: false,
};

export const purchaseSlice = createAppSlice({
  name: 'purchase',
  initialState,
  reducers: create => ({
    selectTariff: create.reducer((state, action: PayloadAction<TariffId>) => {
      state.selectedTariffId = action.payload;
    }),
    toggleConsent: create.reducer(state => {
      state.isConsentChecked = !state.isConsentChecked;
      if (state.isConsentChecked) {
        state.hasConsentError = false;
      }
    }),
    setConsentError: create.reducer((state, action: PayloadAction<boolean>) => {
      state.hasConsentError = action.payload;
    }),
    triggerPulse: create.reducer(state => {
      state.shouldPulse = true;
    }),
    resetPulse: create.reducer(state => {
      state.shouldPulse = false;
    }),
  }),
  selectors: {
    selectSelectedTariffId: state => state.selectedTariffId,
    selectIsConsentChecked: state => state.isConsentChecked,
    selectShouldPulse: state => state.shouldPulse,
    selectHasConsentError: state => state.hasConsentError,
  },
});

export const { selectTariff, toggleConsent, setConsentError, triggerPulse, resetPulse } = purchaseSlice.actions;

export const { selectSelectedTariffId, selectIsConsentChecked, selectShouldPulse, selectHasConsentError } =
  purchaseSlice.selectors;
