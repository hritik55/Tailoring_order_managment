import { RootState } from "@/src/store";
import { generateNotifications } from "@/src/store/notificationsSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function NotificationSync() {
  const dispatch = useDispatch();
  const bookings = useSelector((s: RootState) => s.bookings.list);

  useEffect(() => {
    dispatch(generateNotifications(bookings));
  }, [bookings]);

  return null;
}
