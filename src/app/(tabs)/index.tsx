import BookingCard from "@/src/components/BookingCard";
import CalendarView from "@/src/components/CalendarView";
import StatCard from "@/src/components/StatCard";
import { selectAllBookings } from "@/src/store/bookingsSlice";
import { isOverdue } from "@/src/utils/dateHelpers";
import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";

export default function DashboardScreen() {
  const bookings = useSelector(selectAllBookings);

  const total = bookings.length;
  const inProgress = bookings.filter((b) => b.status === "inprogress").length;
  const completed = bookings.filter((b) => b.status === "completed").length;
  const delayed = bookings.filter(
    (b) => b.status !== "completed" && isOverdue(b.deliveryDate),
  ).length;

  const recent = [...bookings]
    .sort((a, b) => a.deliveryDate.localeCompare(b.deliveryDate))
    .slice(0, 5);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.appName}>Stitch & Co.</Text>
          <Text style={styles.subtitle}>Shop Dashboard</Text>
        </View>

        <View style={styles.statsRow}>
          <StatCard label="Total" value={total} color="#6366F1" />
          <StatCard label="In Progress" value={inProgress} color="#3B82F6" />
        </View>
        <View style={styles.statsRow}>
          <StatCard label="Completed" value={completed} color="#10B981" />
          <StatCard label="Delayed" value={delayed} color="#EF4444" />
        </View>

        <Text style={styles.sectionTitle}>Delivery Calendar</Text>
        <CalendarView />

        <Text style={styles.sectionTitle}>Upcoming Deliveries</Text>
        {recent.length === 0 ? (
          <Text style={styles.empty}>No bookings yet.</Text>
        ) : (
          recent.map((b) => <BookingCard key={b.id} booking={b} />)
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F9FAFB" },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 32 },
  header: { marginBottom: 16 },
  appName: { fontSize: 24, fontWeight: "800", color: "#111827" },
  subtitle: { fontSize: 13, color: "#6B7280", marginTop: 2 },
  statsRow: { flexDirection: "row", marginBottom: 8 },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    marginTop: 20,
    marginBottom: 12,
  },
  empty: {
    fontSize: 13,
    color: "#9CA3AF",
    textAlign: "center",
    paddingVertical: 24,
  },
});
