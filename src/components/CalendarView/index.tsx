import { RootState } from "@/src/store";
import { Booking, BookingStatus } from "@/src/store/bookingsSlice";
import {
  getDaysInMonth,
  getFirstDayOfMonth,
  isSameDate,
  MONTH_NAMES,
} from "@/src/utils/dateHelpers";
import React, { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSelector } from "react-redux";

const STATUS_COLORS: Record<BookingStatus, string> = {
  todo: "#9CA3AF",
  inprogress: "#3B82F6",
  completed: "#10B981",
  "on-hold": "#F59E0B",
};

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarView() {
  const bookings = useSelector((s: RootState) => s.bookings.list);
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [popoverVisible, setPopoverVisible] = useState(false);

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else setMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else setMonth((m) => m + 1);
  };

  const bookingsForDay = (day: number): Booking[] => {
    const date = new Date(year, month, day);
    return bookings.filter((b) => isSameDate(b.deliveryDate, date));
  };

  const isToday = (day: number) => {
    return (
      day === now.getDate() &&
      month === now.getMonth() &&
      year === now.getFullYear()
    );
  };

  const handleDayPress = (day: number) => {
    setSelectedDay(new Date(year, month, day));
    setPopoverVisible(true);
  };

  const selectedBookings = selectedDay
    ? bookings.filter((b) => isSameDate(b.deliveryDate, selectedDay))
    : [];

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  // pad to full rows
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <View style={styles.container}>
      <View style={styles.nav}>
        <TouchableOpacity onPress={prevMonth} style={styles.navBtn}>
          <Text style={styles.navArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.monthTitle}>
          {MONTH_NAMES[month]} {year}
        </Text>
        <TouchableOpacity onPress={nextMonth} style={styles.navBtn}>
          <Text style={styles.navArrow}>›</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.dayLabels}>
        {DAY_LABELS.map((d) => (
          <Text key={d} style={styles.dayLabel}>
            {d}
          </Text>
        ))}
      </View>

      <View style={styles.grid}>
        {cells.map((day, idx) => {
          if (day === null)
            return <View key={`empty-${idx}`} style={styles.cell} />;
          const dayBookings = bookingsForDay(day);
          return (
            <TouchableOpacity
              key={day}
              style={[styles.cell, isToday(day) && styles.today]}
              onPress={() => handleDayPress(day)}
            >
              <Text style={[styles.dayNum, isToday(day) && styles.todayText]}>
                {day}
              </Text>
              <View style={styles.dots}>
                {dayBookings.slice(0, 3).map((b) => (
                  <View
                    key={b.id}
                    style={[
                      styles.dot,
                      { backgroundColor: STATUS_COLORS[b.status] },
                    ]}
                  />
                ))}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <Modal visible={popoverVisible} transparent animationType="fade">
        <Pressable
          style={styles.overlay}
          onPress={() => setPopoverVisible(false)}
        >
          <Pressable style={styles.popover} onPress={() => {}}>
            <Text style={styles.popoverTitle}>
              {selectedDay
                ? `${selectedDay.getDate()} ${MONTH_NAMES[selectedDay.getMonth()]} ${selectedDay.getFullYear()}`
                : ""}
            </Text>
            {selectedBookings.length === 0 ? (
              <Text style={styles.empty}>No deliveries on this day.</Text>
            ) : (
              <ScrollView>
                {selectedBookings.map((b) => (
                  <View key={b.id} style={styles.popoverItem}>
                    <View
                      style={[
                        styles.statusDot,
                        { backgroundColor: STATUS_COLORS[b.status] },
                      ]}
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.popoverName}>{b.customer.name}</Text>
                      <Text style={styles.popoverDesc} numberOfLines={1}>
                        {b.description}
                      </Text>
                    </View>
                  </View>
                ))}
              </ScrollView>
            )}
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setPopoverVisible(false)}
            >
              <Text style={styles.closeBtnText}>Close</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  nav: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  navBtn: { padding: 8 },
  navArrow: { fontSize: 22, color: "#374151", fontWeight: "600" },
  monthTitle: { fontSize: 15, fontWeight: "700", color: "#111827" },
  dayLabels: { flexDirection: "row", marginBottom: 4 },
  dayLabel: {
    flex: 1,
    textAlign: "center",
    fontSize: 11,
    color: "#9CA3AF",
    fontWeight: "600",
  },
  grid: { flexDirection: "row", flexWrap: "wrap" },
  cell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 2,
  },
  today: {
    backgroundColor: "#EFF6FF",
    borderRadius: 8,
  },
  dayNum: { fontSize: 13, color: "#374151" },
  todayText: { color: "#1D4ED8", fontWeight: "700" },
  dots: { flexDirection: "row", gap: 2, marginTop: 2 },
  dot: { width: 5, height: 5, borderRadius: 3 },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  popover: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 20,
    width: "80%",
    maxHeight: "60%",
  },
  popoverTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 12,
  },
  empty: {
    fontSize: 13,
    color: "#9CA3AF",
    textAlign: "center",
    paddingVertical: 12,
  },
  popoverItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    gap: 10,
  },
  statusDot: { width: 10, height: 10, borderRadius: 5 },
  popoverName: { fontSize: 13, fontWeight: "600", color: "#111827" },
  popoverDesc: { fontSize: 12, color: "#6B7280", marginTop: 1 },
  closeBtn: {
    marginTop: 16,
    backgroundColor: "#F3F4F6",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  closeBtnText: { fontSize: 13, fontWeight: "600", color: "#374151" },
});
