import { seedBookings } from "@/src/utils/seedData";
import { createSelector, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { format } from "date-fns";
import { v4 as uuidv4 } from "uuid";

export type BookingStatus = "todo" | "inprogress" | "completed" | "on-hold";
export type FilterType =
  | "all"
  | "todo"
  | "inprogress"
  | "completed"
  | "on-hold";

export interface Booking {
  id: string;
  createdAt: string;
  deliveryDate: string;
  status: BookingStatus;
  customer: {
    name: string;
    phone: string;
    email?: string;
  };
  description: string;
  measurements?: string;
}

interface BookingsState {
  list: Booking[];
  filter: FilterType;
}

const initialState: BookingsState = {
  list: seedBookings,
  filter: "all",
};

const STATUS_CYCLE: BookingStatus[] = [
  "todo",
  "inprogress",
  "completed",
  "on-hold",
];

const bookingsSlice = createSlice({
  name: "bookings",
  initialState,
  reducers: {
    addBooking: (
      state,
      action: PayloadAction<Omit<Booking, "id" | "createdAt">>,
    ) => {
      state.list.unshift({
        ...action.payload,
        id: uuidv4(),
        createdAt: format(new Date(), "yyyy-MM-dd"),
      });
    },
    removeBooking: (state, action: PayloadAction<string>) => {
      state.list = state.list.filter((b) => b.id !== action.payload);
    },
    updateBookingStatus: (state, action: PayloadAction<string>) => {
      const booking = state.list.find((b) => b.id === action.payload);
      if (booking) {
        const idx = STATUS_CYCLE.indexOf(booking.status);
        booking.status = STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];
      }
    },
    setFilter: (state, action: PayloadAction<FilterType>) => {
      state.filter = action.payload;
    },
  },
});

export const { addBooking, removeBooking, updateBookingStatus, setFilter } =
  bookingsSlice.actions;
export default bookingsSlice.reducer;

// Selectors
export const selectAllBookings = (state: { bookings: BookingsState }) =>
  state.bookings.list;
export const selectFilter = (state: { bookings: BookingsState }) =>
  state.bookings.filter;

export const selectFilteredBookings = createSelector(
  selectAllBookings,
  selectFilter,
  (list, filter) =>
    filter === "all" ? list : list.filter((b) => b.status === filter),
);
