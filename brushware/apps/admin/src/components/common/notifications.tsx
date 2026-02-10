import React from "react";
import {
  NotificationStatus,
  useNotification,
} from "../../contexts/notification-context";
import { clsx } from "clsx";
export default function Notifications() {
  const { notifications } = useNotification();

  if (notifications?.length < 1){
    return null
  }

  return (
    <div className="absolute flex flex-col w-[20em] items-center py-5 gap-y-2 left-[calc(50vw-10em)]">
      {notifications.map((notification, idx) => (
        <div
          key={idx}
          className={clsx(
            "border border-base-300 z-20 bg-base-200 py-3 px-5 rounded-md",
            notification.status === NotificationStatus.ERROR && "bg-error/80",
            notification.status === NotificationStatus.SUCCESS &&
              "bg-success/80",
            notification.status === NotificationStatus.INFO && "bg-info/80"
          )}
        >
          {notification.message}
        </div>
      ))}
    </div>
  );
}
