import { addBooking, BookingStatus } from "@/src/store/bookingsSlice";
import { format } from "date-fns";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch } from "react-redux";

interface Props {
  visible: boolean;
  onClose: () => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  deliveryDate?: string;
  description?: string;
}

const STATUS_OPTIONS: { value: BookingStatus; label: string }[] = [
  { value: "todo", label: "To Do" },
  { value: "inprogress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "on-hold", label: "On Hold" },
];

const today = format(new Date(), "yyyy-MM-dd");

export default function BookingModal({ visible, onClose }: Props) {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [description, setDescription] = useState("");
  const [measurements, setMeasurements] = useState("");
  const [status, setStatus] = useState<BookingStatus>("todo");
  const [errors, setErrors] = useState<FormErrors>({});

  const reset = () => {
    setName("");
    setPhone("");
    setEmail("");
    setDeliveryDate("");
    setDescription("");
    setMeasurements("");
    setStatus("todo");
    setErrors({});
  };

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!name.trim()) e.name = "Customer name is required.";
    if (!phone.trim()) e.phone = "Phone number is required.";
    else if (!/^\d{10}$/.test(phone.trim()))
      e.phone = "Enter a valid 10-digit phone number.";
    if (!deliveryDate.trim()) e.deliveryDate = "Delivery date is required.";
    else if (!/^\d{4}-\d{2}-\d{2}$/.test(deliveryDate))
      e.deliveryDate = "Use format YYYY-MM-DD.";
    else if (deliveryDate < today)
      e.deliveryDate = "Delivery date must be today or later.";
    if (!description.trim()) e.description = "Description is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    dispatch(
      addBooking({
        deliveryDate,
        status,
        customer: {
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
        },
        description: description.trim(),
        measurements: measurements.trim() || undefined,
      }),
    );
    reset();
    onClose();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.header}>
          <Text style={styles.title}>New Booking</Text>
          <TouchableOpacity onPress={handleClose}>
            <Text style={styles.cancel}>Cancel</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.form} keyboardShouldPersistTaps="handled">
          <Field label="Customer Name *" error={errors.name}>
            <TextInput
              style={[styles.input, errors.name && styles.inputError]}
              value={name}
              onChangeText={setName}
              placeholder="e.g. Arjun Sharma"
            />
          </Field>

          <Field label="Phone Number *" error={errors.phone}>
            <TextInput
              style={[styles.input, errors.phone && styles.inputError]}
              value={phone}
              onChangeText={setPhone}
              placeholder="10-digit mobile number"
              keyboardType="phone-pad"
              maxLength={10}
            />
          </Field>

          <Field label="Email (optional)">
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="customer@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </Field>

          <Field label="Delivery Date *" error={errors.deliveryDate}>
            <TextInput
              style={[styles.input, errors.deliveryDate && styles.inputError]}
              value={deliveryDate}
              onChangeText={setDeliveryDate}
              placeholder="YYYY-MM-DD"
              maxLength={10}
            />
          </Field>

          <Field label="Description *" error={errors.description}>
            <TextInput
              style={[
                styles.input,
                styles.multiline,
                errors.description && styles.inputError,
              ]}
              value={description}
              onChangeText={setDescription}
              placeholder="e.g. Sherwani for wedding with gold zari embroidery"
              multiline
              numberOfLines={3}
            />
          </Field>

          <Field label="Measurements (optional)">
            <TextInput
              style={[styles.input, styles.multiline]}
              value={measurements}
              onChangeText={setMeasurements}
              placeholder='e.g. Chest: 42", Waist: 36"'
              multiline
              numberOfLines={3}
            />
          </Field>

          <Field label="Initial Status">
            <View style={styles.statusRow}>
              {STATUS_OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt.value}
                  style={[
                    styles.statusChip,
                    status === opt.value && styles.statusChipActive,
                  ]}
                  onPress={() => setStatus(opt.value)}
                >
                  <Text
                    style={[
                      styles.statusChipText,
                      status === opt.value && styles.statusChipTextActive,
                    ]}
                  >
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </Field>

          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
            <Text style={styles.submitBtnText}>Add Booking</Text>
          </TouchableOpacity>

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <View style={fieldStyles.wrapper}>
      <Text style={fieldStyles.label}>{label}</Text>
      {children}
      {error ? <Text style={fieldStyles.error}>{error}</Text> : null}
    </View>
  );
}

const fieldStyles = StyleSheet.create({
  wrapper: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: "600", color: "#374151", marginBottom: 6 },
  error: { fontSize: 12, color: "#DC2626", marginTop: 4 },
});

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  title: { fontSize: 18, fontWeight: "700", color: "#111827" },
  cancel: { fontSize: 15, color: "#6366F1", fontWeight: "600" },
  form: { flex: 1, paddingHorizontal: 20, paddingTop: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#111827",
    backgroundColor: "#FAFAFA",
  },
  inputError: { borderColor: "#F87171" },
  multiline: { minHeight: 80, textAlignVertical: "top" },
  statusRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  statusChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    backgroundColor: "#F9FAFB",
  },
  statusChipActive: { backgroundColor: "#4F46E5", borderColor: "#4F46E5" },
  statusChipText: { fontSize: 13, color: "#374151", fontWeight: "500" },
  statusChipTextActive: { color: "#fff" },
  submitBtn: {
    backgroundColor: "#4F46E5",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },
  submitBtnText: { color: "#fff", fontSize: 15, fontWeight: "700" },
});
