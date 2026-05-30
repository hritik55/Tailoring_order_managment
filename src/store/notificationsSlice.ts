import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';
import { isPast, addDays, isWithinInterval, startOfDay } from 'date-fns';
import { Booking } from './bookingsSlice';

export type NotificationType = 'upcoming' | 'delayed';

export interface AppNotification {
  id: string;
  bookingId: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  createdAt: string;
  customerName: string;
  deliveryDate: string;
}

interface NotificationsState {
  items: AppNotification[];
  unreadCount: number;
}

const initialState: NotificationsState = {
  items: [],
  unreadCount: 0,
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    generateNotifications: (state, action: PayloadAction<Booking[]>) => {
      const bookings = action.payload;
      const today = startOfDay(new Date());
      const twoDaysLater = addDays(today, 2);

      const newItems: AppNotification[] = [];

      for (const booking of bookings) {
        if (booking.status === 'completed') continue;

        const delivery = startOfDay(new Date(booking.deliveryDate));

        if (isPast(delivery) && delivery < today) {
          newItems.push({
            id: uuidv4(),
            bookingId: booking.id,
            message: `Order for ${booking.customer.name} is overdue. Delivery was on ${booking.deliveryDate}.`,
            type: 'delayed',
            isRead: false,
            createdAt: new Date().toISOString(),
            customerName: booking.customer.name,
            deliveryDate: booking.deliveryDate,
          });
        } else if (isWithinInterval(delivery, { start: today, end: twoDaysLater })) {
          newItems.push({
            id: uuidv4(),
            bookingId: booking.id,
            message: `Order for ${booking.customer.name} is due on ${booking.deliveryDate}.`,
            type: 'upcoming',
            isRead: false,
            createdAt: new Date().toISOString(),
            customerName: booking.customer.name,
            deliveryDate: booking.deliveryDate,
          });
        }
      }

      state.items = newItems;
      state.unreadCount = newItems.filter((n) => !n.isRead).length;
    },
    markAsRead: (state, action: PayloadAction<string>) => {
      const item = state.items.find((n) => n.id === action.payload);
      if (item && !item.isRead) {
        item.isRead = true;
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    markAllRead: (state) => {
      state.items.forEach((n) => (n.isRead = true));
      state.unreadCount = 0;
    },
  },
});

export const { generateNotifications, markAsRead, markAllRead } = notificationsSlice.actions;
export default notificationsSlice.reducer;
