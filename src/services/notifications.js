// Notifications removed: no-op exports to keep imports safe
export const configureNotifications = () => {};
export const registerForPushNotificationsAsync = async () => null;
export const scheduleLocalNotification = async () => null;
export const cancelAllScheduledNotifications = async () => {};

export default {
  configureNotifications,
  registerForPushNotificationsAsync,
  scheduleLocalNotification,
  cancelAllScheduledNotifications,
};