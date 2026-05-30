import { BookingStatus } from "@/src/store/bookingsSlice";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const BADGE_CONFIG: Record<
  BookingStatus,
  { bg: string; text: string; label: string }
> = {
  todo: { bg: "#E5E7EB", text: "#374151", label: "To Do" },
  inprogress: { bg: "#DBEAFE", text: "#1D4ED8", label: "In Progress" },
  completed: { bg: "#D1FAE5", text: "#065F46", label: "Completed" },
  "on-hold": { bg: "#FEF3C7", text: "#92400E", label: "On Hold" },
};

export default function StatusBadge({ status }: { status: BookingStatus }) {
  const cfg = BADGE_CONFIG[status];
  return (
    <View style={[styles.badge, { backgroundColor: cfg.bg }]}>
      <Text style={[styles.label, { color: cfg.text }]}>{cfg.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  label: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
});
