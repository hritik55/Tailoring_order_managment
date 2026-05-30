import { AppNotification, markAsRead } from "@/src/store/notificationsSlice";
import { formatDate, formatRelative } from "@/src/utils/dateHelpers";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";

export default function NotificationItem({ item }: { item: AppNotification }) {
  const dispatch = useDispatch();

  return (
    <TouchableOpacity
      style={[styles.item, !item.isRead && styles.unread]}
      onPress={() => dispatch(markAsRead(item.id))}
      activeOpacity={0.7}
    >
      <View
        style={[
          styles.typeBadge,
          item.type === "delayed" ? styles.delayed : styles.upcoming,
        ]}
      >
        <Text style={styles.typeText}>{item.type.toUpperCase()}</Text>
      </View>
      <Text style={styles.message}>{item.message}</Text>
      <View style={styles.meta}>
        <Text style={styles.delivery}>
          Delivery: {formatDate(item.deliveryDate)}
        </Text>
        <Text style={styles.relative}>{formatRelative(item.createdAt)}</Text>
      </View>
      {!item.isRead && <View style={styles.dot} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  unread: { borderLeftWidth: 3, borderLeftColor: "#6366F1" },
  typeBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    marginBottom: 6,
  },
  upcoming: { backgroundColor: "#FEF3C7" },
  delayed: { backgroundColor: "#FEE2E2" },
  typeText: { fontSize: 10, fontWeight: "700", letterSpacing: 0.8 },
  message: { fontSize: 13, color: "#374151", lineHeight: 18, marginBottom: 8 },
  meta: { flexDirection: "row", justifyContent: "space-between" },
  delivery: { fontSize: 11, color: "#6B7280" },
  relative: { fontSize: 11, color: "#9CA3AF" },
  dot: {
    position: "absolute",
    top: 14,
    right: 14,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#6366F1",
  },
});
