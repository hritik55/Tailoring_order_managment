import StatusBadge from "@/src/components/StatusBadge";
import {
  Booking,
  removeBooking,
  updateBookingStatus,
} from "@/src/store/bookingsSlice";
import { formatDate } from "@/src/utils/dateHelpers";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";

interface Props {
  booking: Booking;
}

export default function BookingCard({ booking }: Props) {
  const dispatch = useDispatch();

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.customerInfo}>
          <Text style={styles.name}>{booking.customer.name}</Text>
          <Text style={styles.phone}>{booking.customer.phone}</Text>
        </View>
        <StatusBadge status={booking.status} />
      </View>

      <Text style={styles.description} numberOfLines={2}>
        {booking.description}
      </Text>

      <View style={styles.dates}>
        <Text style={styles.dateText}>
          <Text style={styles.dateLabel}>Created: </Text>
          {formatDate(booking.createdAt)}
        </Text>
        <Text style={styles.dateText}>
          <Text style={styles.dateLabel}>Delivery: </Text>
          {formatDate(booking.deliveryDate)}
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.btnCycle}
          onPress={() => dispatch(updateBookingStatus(booking.id))}
        >
          <Text style={styles.btnCycleText}>Next Status</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.btnRemove}
          onPress={() => dispatch(removeBooking(booking.id))}
        >
          <Text style={styles.btnRemoveText}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  customerInfo: { flex: 1, marginRight: 8 },
  name: { fontSize: 15, fontWeight: "700", color: "#111827" },
  phone: { fontSize: 12, color: "#6B7280", marginTop: 2 },
  description: {
    fontSize: 13,
    color: "#374151",
    lineHeight: 18,
    marginBottom: 10,
  },
  dates: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  dateText: { fontSize: 12, color: "#6B7280" },
  dateLabel: { fontWeight: "600", color: "#374151" },
  actions: { flexDirection: "row", gap: 8 },
  btnCycle: {
    flex: 1,
    backgroundColor: "#EFF6FF",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#BFDBFE",
  },
  btnCycleText: { fontSize: 13, fontWeight: "600", color: "#1D4ED8" },
  btnRemove: {
    flex: 1,
    backgroundColor: "#FEF2F2",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  btnRemoveText: { fontSize: 13, fontWeight: "600", color: "#DC2626" },
});
