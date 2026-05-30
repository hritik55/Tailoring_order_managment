import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const bookings = sqliteTable("bookings", {
  id: text("id").primaryKey(),
  createdAt: text("createdAt").default("(datetime('now'))"),
  deliveryDate: text("deliveryDate"),
  status: text("status"),
  customerName: text("customerName"),
  customerPhone: text("customerPhone"),
  customerEmail: text("customerEmail"),
  description: text("description"),
  measurements: text("measurements"),
});

export const notifications = sqliteTable("notifications", {
  id: text("id").primaryKey(),
  bookingId: text("bookingId").references(() => bookings.id),
  createdAt: text("createdAt").default("(datetime('now'))"),
  title: text("title"),
  message: text("message"),
  read: integer("read").default(0),
});
