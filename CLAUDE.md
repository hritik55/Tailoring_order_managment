Build a Tailoring Shop Management System as a React Native mobile
application using Expo SDK 54. Use Expo Router for file-based
navigation, Redux Toolkit for state management, date-fns for date
utilities, and React Native StyleSheet for styling (no Tailwind, no
external UI libraries). The app should feel like a polished internal
business tool — clean, utilitarian, and information-dense.

---

## TECH STACK

- React Native 0.81 + React 19 (functional components + hooks)
- Expo SDK 54 (Expo Router v6, file-based routing)
- Redux Toolkit (createSlice, createSelector)
- date-fns (date formatting and comparison)
- React Native StyleSheet (no CSS Modules, no Tailwind)
- @expo/vector-icons for icons (Ionicons / MaterialIcons)
- React Native Reanimated + Gesture Handler (already installed)
- TypeScript throughout — all files use .ts / .tsx
- No external UI library — write all components from scratch

---

## REDUX STORE SHAPE

{
  bookings: {
    list: Booking[],
    filter: 'all' | 'todo' | 'inprogress' | 'completed' | 'on-hold'
  },
  notifications: {
    items: Notification[],
    unreadCount: number
  }
}

Booking type:
{
  id: string (uuid),
  createdAt: string (ISO date),
  deliveryDate: string (ISO date),
  status: 'todo' | 'inprogress' | 'completed' | 'on-hold',
  customer: {
    name: string,
    phone: string,
    email?: string
  },
  description: string,
  measurements?: string (optional notes)
}

Notification type:
{
  id: string,
  bookingId: string,
  message: string,
  type: 'upcoming' | 'delayed',
  isRead: boolean,
  createdAt: string
}

---

## FEATURES TO BUILD

### 1. Booking Management (bookingsSlice)

- addBooking: generates uuid, sets createdAt to today's date
- removeBooking: removes by id
- updateBookingStatus: cycles between statuses
- setFilter: filters the visible booking list

### 2. Notification System (notificationsSlice)

- generateNotifications: a thunk or selector that scans all bookings
  and creates notifications for:
  - "upcoming": delivery is within the next 2 days and status
    is not 'completed'
  - "delayed": delivery date has passed and status is not 'completed'
- markAsRead: marks a single notification as read
- markAllRead: clears unreadCount
- Notifications should auto-regenerate whenever the bookings list
  changes (use useEffect in the root layout)

### 3. Dashboard Screen (app/(tabs)/index.tsx)

- Summary stat cards at the top:
  - Total Bookings
  - In Progress
  - Completed
  - Delayed (past due, not completed)
- Calendar View (custom month calendar using View + Text):
  - Display current month grid (Sun–Sat)
  - Each day cell shows colored dots for bookings due that day
  - Tapping a day shows a Modal or bottom sheet listing those bookings
  - Highlight today's date
  - Allow navigation to previous/next month using header arrows
- Recent Bookings list (latest 5, sorted by deliveryDate ascending)
  rendered with FlatList

### 4. Bookings Screen (app/(tabs)/bookings.tsx)

- Filter tabs: All | Todo | In Progress | Completed | On Hold
  (horizontally scrollable ScrollView)
- Booking cards showing:
  - Customer name + phone
  - Created date and delivery date
  - Status badge (color-coded)
  - Description (numberOfLines={2})
  - Action buttons: Change Status, Remove Booking
- Add Booking FAB (floating action button, bottom right) opens a Modal
- Modal form fields:
  - Customer Name (required)
  - Phone Number (required, numeric keyboard)
  - Email (optional, email keyboard)
  - Delivery Date (TextInput with YYYY-MM-DD format, required,
    must be today or later)
  - Description (multiline TextInput, required)
  - Measurements (multiline TextInput, optional)
  - Initial Status (custom Picker — defaults to 'todo')
- Form validation with inline error messages beneath each field

### 5. Notifications Screen (app/(tabs)/notifications.tsx)

- Notification bell tab with unreadCount badge on the tab icon
- FlatList of all notifications
- Each notification shows:
  - Type label: UPCOMING or DELAYED
  - Booking customer name + delivery date
  - Message
  - Relative time (e.g. "2 days ago")
- "Mark all as read" button at the top
- Empty state message when no notifications

---

## NAVIGATION & LAYOUT

- Expo Router file-based routing
- Bottom tab navigator (app/(tabs)/_layout.tsx):
  - Dashboard tab (home icon)
  - Bookings tab (list icon)
  - Notifications tab (bell icon with badge)
- Root layout (app/_layout.tsx):
  - Wraps the app in Redux <Provider>
  - Runs the notification auto-generation useEffect
  - Sets up SafeAreaProvider and GestureHandlerRootView

---

## SEED DATA

Pre-populate the Redux store with 6–8 realistic bookings:

- Mix of statuses (todo, inprogress, completed, on-hold)
- Some with delivery dates in the past (to trigger delayed
  notifications)
- Some with delivery dates within 2 days (to trigger upcoming
  notifications)
- Use realistic Indian customer names and phone numbers
- Varied clothing descriptions (e.g. "Sherwani for wedding",
  "Blouse with embroidery", "3-piece suit for interview")

---

## UI / VISUAL REQUIREMENTS

- Color-code status badges:
  - todo → gray
  - inprogress → blue
  - completed → green
  - on-hold → amber/orange
- Notification types:
  - upcoming → yellow/amber
  - delayed → red
- Calendar day cells with bookings show colored dots matching
  the booking status
- Use SafeAreaView and KeyboardAvoidingView where appropriate
- All touchable elements use TouchableOpacity or Pressable
- No placeholder lorem ipsum — all copy should be contextually
  relevant to a tailoring business

---

## FILE STRUCTURE

app/
  _layout.tsx           (root layout — Provider, SafeArea, GestureHandler)
  (tabs)/
    _layout.tsx         (bottom tab navigator)
    index.tsx           (Dashboard screen)
    bookings.tsx        (Bookings screen)
    notifications.tsx   (Notifications screen)

store/
  index.ts
  bookingsSlice.ts
  notificationsSlice.ts

components/
  BookingCard/
  BookingModal/
  CalendarView/
  NotificationItem/
  StatusBadge/
  StatCard/

utils/
  dateHelpers.ts        (formatting, comparison helpers using date-fns)
  seedData.ts           (initial bookings array)
