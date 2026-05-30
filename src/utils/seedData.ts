import { Booking } from "@/src/store/bookingsSlice";
import { addDays, format, subDays } from "date-fns";

const today = new Date();
const d = (offset: number) =>
  format(
    offset >= 0 ? addDays(today, offset) : subDays(today, Math.abs(offset)),
    "yyyy-MM-dd",
  );

export const seedBookings: Booking[] = [
  {
    id: "seed-1",
    createdAt: d(-20),
    deliveryDate: d(-3),
    status: "inprogress",
    customer: {
      name: "Arjun Sharma",
      phone: "9876543210",
      email: "arjun@gmail.com",
    },
    description: "Sherwani for wedding with gold zari embroidery",
    measurements: 'Chest: 42", Waist: 36", Height: 5\'10"',
  },
  {
    id: "seed-2",
    createdAt: d(-15),
    deliveryDate: d(-5),
    status: "inprogress",
    customer: { name: "Priya Nair", phone: "9845012345" },
    description: "Silk blouse with mirror work embroidery for saree",
    measurements: 'Bust: 36", Waist: 28"',
  },
  {
    id: "seed-3",
    createdAt: d(-10),
    deliveryDate: d(1),
    status: "todo",
    customer: {
      name: "Rohit Verma",
      phone: "9123456789",
      email: "rohit.v@yahoo.com",
    },
    description: "3-piece suit for job interview — navy blue, slim fit",
    measurements: 'Chest: 40", Waist: 32", Trouser: 30"',
  },
  {
    id: "seed-4",
    createdAt: d(-8),
    deliveryDate: d(2),
    status: "inprogress",
    customer: { name: "Meera Krishnan", phone: "9988776655" },
    description: "Anarkali suit with heavy dupatta for engagement ceremony",
    measurements: 'Bust: 34", Hip: 38", Length: 52"',
  },
  {
    id: "seed-5",
    createdAt: d(-30),
    deliveryDate: d(-10),
    status: "completed",
    customer: {
      name: "Suresh Patel",
      phone: "9765432108",
      email: "suresh.p@gmail.com",
    },
    description: "Bandhgala jacket for Diwali party in cream silk",
    measurements: 'Chest: 44", Sleeve: 25"',
  },
  {
    id: "seed-6",
    createdAt: d(-5),
    deliveryDate: d(7),
    status: "on-hold",
    customer: { name: "Kavitha Reddy", phone: "9654321087" },
    description:
      "Lehenga choli with hand embroidery — awaiting fabric delivery",
    measurements: 'Bust: 32", Waist: 26", Hip: 36", Length: 44"',
  },
  {
    id: "seed-7",
    createdAt: d(-12),
    deliveryDate: d(-2),
    status: "inprogress",
    customer: {
      name: "Vikram Singh",
      phone: "9543210876",
      email: "vikram.s@hotmail.com",
    },
    description: "Jodhpuri suit set for cousin's wedding reception",
    measurements: 'Chest: 38", Waist: 30", Trouser: 28"',
  },
  {
    id: "seed-8",
    createdAt: d(-3),
    deliveryDate: d(14),
    status: "todo",
    customer: { name: "Anjali Menon", phone: "9432108765" },
    description: "Cotton kurta set — 3 pieces, casual office wear",
    measurements: 'Bust: 38", Waist: 30", Hip: 40"',
  },
];
