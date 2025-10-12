import { configureStore } from '@reduxjs/toolkit';
import { combineSlices } from '@reduxjs/toolkit';

import { fitHubApiSlice } from '@/2_features/Offer/redux/fitHubApiSlice';
import { purchaseSlice } from '@/2_features/Purchase/redux/purchaseSlice';

/** @private использовать только в конфиге редакса */
export const rootReducer = combineSlices(fitHubApiSlice, purchaseSlice);

/** @private использовать только в конфиге редакса */
export const makeStore = () =>
  configureStore({
    reducer: rootReducer,
    middleware: getDefaultMiddleware => getDefaultMiddleware().concat(fitHubApiSlice.middleware),
  });
