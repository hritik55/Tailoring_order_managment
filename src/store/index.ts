import { configureStore } from '@reduxjs/toolkit';
import bookingsReducer from './bookingsSlice';
import notificationsReducer from './notificationsSlice';

export const store = configureStore({
  reducer: {
    bookings: bookingsReducer,
    notifications: notificationsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
