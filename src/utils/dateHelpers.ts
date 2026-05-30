import { format, formatDistanceToNow, isPast, startOfDay, isToday, isSameDay } from 'date-fns';

export const formatDate = (dateStr: string) =>
  format(new Date(dateStr), 'dd MMM yyyy');

export const formatRelative = (dateStr: string) =>
  formatDistanceToNow(new Date(dateStr), { addSuffix: true });

export const isOverdue = (dateStr: string) =>
  isPast(startOfDay(new Date(dateStr))) && !isToday(new Date(dateStr));

export const isSameDate = (dateStr: string, date: Date) =>
  isSameDay(new Date(dateStr), date);

export const getDaysInMonth = (year: number, month: number) =>
  new Date(year, month + 1, 0).getDate();

export const getFirstDayOfMonth = (year: number, month: number) =>
  new Date(year, month, 1).getDay();

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
