import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const NotificationContext = createContext();

const NOTIFICATIONS_STORAGE_KEY = 'app_notifications';
const READ_NOTIFICATIONS_KEY = 'read_notification_ids';

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [readNotificationIds, setReadNotificationIds] = useState(new Set());
  const [loading, setLoading] = useState(true);

  // Load notifications and read status from AsyncStorage
  useEffect(() => {
    loadNotifications();
    loadReadStatus();
  }, []);

  const loadNotifications = async () => {
    try {
      const stored = await AsyncStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setNotifications(parsed);
      } else {
        // Initialize with welcome notification
        const welcomeNotification = {
          id: Date.now().toString(),
          title: 'Welcome to CulturalBridge!',
          message: 'Start exploring activities and communities to connect with fellow international students.',
          time: 'Just now',
          timestamp: Date.now(),
          read: false,
        };
        setNotifications([welcomeNotification]);
        await AsyncStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify([welcomeNotification]));
      }
      setLoading(false);
    } catch (error) {
      console.error('Error loading notifications:', error);
      setLoading(false);
    }
  };

  const loadReadStatus = async () => {
    try {
      const stored = await AsyncStorage.getItem(READ_NOTIFICATIONS_KEY);
      if (stored) {
        const readIds = JSON.parse(stored);
        setReadNotificationIds(new Set(readIds));
      }
    } catch (error) {
      console.error('Error loading read status:', error);
    }
  };

  const saveNotifications = async (newNotifications) => {
    try {
      await AsyncStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(newNotifications));
    } catch (error) {
      console.error('Error saving notifications:', error);
    }
  };

  const saveReadStatus = async (readIds) => {
    try {
      await AsyncStorage.setItem(READ_NOTIFICATIONS_KEY, JSON.stringify(Array.from(readIds)));
    } catch (error) {
      console.error('Error saving read status:', error);
    }
  };

  // Add a new notification
  const addNotification = (title, message) => {
    const newNotification = {
      id: Date.now().toString(),
      title,
      message,
      time: 'Just now',
      timestamp: Date.now(),
      read: false,
    };

    const updatedNotifications = [newNotification, ...notifications];
    setNotifications(updatedNotifications);
    saveNotifications(updatedNotifications);
  };

  // Mark notification as read
  const markAsRead = (notificationId) => {
    const updatedReadIds = new Set(readNotificationIds);
    updatedReadIds.add(notificationId);
    setReadNotificationIds(updatedReadIds);
    saveReadStatus(updatedReadIds);

    // Update notification read status
    const updatedNotifications = notifications.map(notif => 
      notif.id === notificationId ? { ...notif, read: true } : notif
    );
    setNotifications(updatedNotifications);
    saveNotifications(updatedNotifications);
  };

  // Mark all notifications as read
  const markAllAsRead = () => {
    const allIds = new Set(notifications.map(n => n.id));
    setReadNotificationIds(allIds);
    saveReadStatus(allIds);

    const updatedNotifications = notifications.map(notif => ({ ...notif, read: true }));
    setNotifications(updatedNotifications);
    saveNotifications(updatedNotifications);
  };

  // Get unread count
  const getUnreadCount = () => {
    return notifications.filter(notif => !readNotificationIds.has(notif.id)).length;
  };

  // Format time for display
  const formatTime = (timestamp) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;
    
    const date = new Date(timestamp);
    return date.toLocaleDateString();
  };

  // Update notification times when modal is opened
  const updateNotificationTimes = () => {
    const updatedNotifications = notifications.map(notif => ({
      ...notif,
      time: formatTime(notif.timestamp),
    }));
    setNotifications(updatedNotifications);
  };

  const value = {
    notifications,
    unreadCount: getUnreadCount(),
    loading,
    addNotification,
    markAsRead,
    markAllAsRead,
    updateNotificationTimes,
    formatTime,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

export default NotificationContext;

