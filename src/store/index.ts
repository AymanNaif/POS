import { configureStore, type Middleware } from '@reduxjs/toolkit';
import posReducer from './posSlice';

const persistenceMiddleware: Middleware = store => next => action => {
  const result = next(action);
  const state = store.getState();
  localStorage.setItem('pos_state', JSON.stringify({
    products: state.pos.products,
    parkedSales: state.pos.parkedSales,
    salesHistory: state.pos.salesHistory,
    cart: state.pos.cart,
    settings: state.pos.settings,
  }));
  return result;
};

export const store = configureStore({
  reducer: {
    pos: posReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(persistenceMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
