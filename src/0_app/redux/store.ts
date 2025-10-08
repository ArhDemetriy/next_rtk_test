import { configureStore } from '@reduxjs/toolkit';
import { combineSlices } from '@reduxjs/toolkit';

import { counterSlice } from '@/2_features/Counter/redux/counterSlice';
import { fitHubApiSlice } from '@/2_features/FitHub/redux/fitHubApiSlice';

/** @private использовать только в конфиге редакса */
export const rootReducer = combineSlices(counterSlice, fitHubApiSlice);

/** @private использовать только в конфиге редакса */
export const makeStore = () =>
  configureStore({
    reducer: rootReducer,
    middleware: getDefaultMiddleware => getDefaultMiddleware().concat(fitHubApiSlice.middleware),
  });
