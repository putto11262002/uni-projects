import React from "react";
export enum NotificationStatus {
  SUCCESS = "success",
  ERROR = "error",
  INFO = "info",
  WARN = "warn",
}

type NotificationType = {
  message: string;
  status?: NotificationStatus;
};

type NotificationContextType = {
  notifications: NotificationType[];
  addNotification: (notification: NotificationType) => void;
};

const notificationContextInitialState: NotificationContextType = {
  notifications: [],
  addNotification: () => {},
};

const NotificationContext = React.createContext<NotificationContextType>(
  notificationContextInitialState
);

export const useNotification = () => React.useContext(NotificationContext)

export default function NotificationContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  let timers: NodeJS.Timeout[] = [];
  const [notifications, setNotifications] = React.useState<NotificationType[]>(
    []
  );

  function addNotification(notification: NotificationType) {
    setNotifications((prevNotifications) => [
      ...prevNotifications,
      notification,
    ]);

    let timer = setTimeout(() => {
      setNotifications((prevNotifications) => {
        return prevNotifications.slice(1);
      });
      timers.shift();
    }, 5000);

    timers.push(timer);
  }


  React.useEffect(() => {
    return () => timers?.forEach((timer) => clearTimeout(timer));
  }, []);

  return (
    <NotificationContext.Provider
      value={{ notifications, addNotification }}
    >
      {children}
    </NotificationContext.Provider>
  );
}
